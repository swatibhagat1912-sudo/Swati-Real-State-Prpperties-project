import React, { useMemo, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { formatUSD } from './PropertyCard3D';

interface MortgageCalculatorProps {
  t: TranslationDictionary;
  initialPrice?: number;
  compact?: boolean;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  t,
  initialPrice = 4500000,
  compact = false,
}) => {
  const [price, setPrice] = useState(initialPrice);
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(6.25);
  const [years, setYears] = useState(30);

  React.useEffect(() => {
    setPrice(initialPrice);
  }, [initialPrice]);

  const calculation = useMemo(() => {
    const clampedPrice = Math.max(50000, price || 0);
    const downAmount = clampedPrice * (downPercent / 100);
    const loanAmount = Math.max(0, clampedPrice - downAmount);
    const monthlyRate = rate / 100 / 12;
    const totalMonths = years * 12;

    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = totalMonths > 0 ? loanAmount / totalMonths : 0;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyPayment = (loanAmount * (monthlyRate * factor)) / (factor - 1);
    }

    const totalPayment = monthlyPayment * totalMonths;
    const totalInterest = Math.max(0, totalPayment - loanAmount);
    const principalRatio = totalPayment > 0 ? (loanAmount / totalPayment) * 100 : 100;

    return {
      downAmount,
      loanAmount,
      monthlyPayment,
      totalInterest,
      totalPayment,
      principalRatio,
    };
  }, [price, downPercent, rate, years]);

  return (
    <section
      id={compact ? undefined : 'mortgage'}
      className={compact ? 'bg-[#F4F5F7] rounded-xl border border-slate-200 p-6 lg:p-8' : 'py-16 lg:py-24 bg-[#F4F5F7]'}
    >
      <div className={compact ? '' : 'max-w-[1440px] mx-auto px-4 lg:px-8'}>
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold tracking-widest text-[#9A742B] mb-2">
            {t.mortgage.kicker}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
            {t.mortgage.title}
          </h2>
          <p className="mt-2 text-sm md:text-base text-slate-600">{t.mortgage.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <label htmlFor="mc-price">{t.mortgage.propertyPrice}</label>
                <span className="font-semibold text-[#0B1424] tabular-nums">
                  {formatUSD(price)}
                </span>
              </div>
              <input
                id="mc-price"
                type="range"
                min={250000}
                max={25000000}
                step={50000}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-[#C9A45C] cursor-pointer"
              />
              <input
                type="number"
                min={50000}
                step={25000}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                aria-label={t.mortgage.propertyPrice}
                className="mt-2 w-full h-10 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <label htmlFor="mc-down">{t.mortgage.downPayment}</label>
                <span className="font-semibold text-[#0B1424] tabular-nums">
                  {downPercent}% ({formatUSD(calculation.downAmount)})
                </span>
              </div>
              <input
                id="mc-down"
                type="range"
                min={5}
                max={60}
                step={1}
                value={downPercent}
                onChange={(e) => setDownPercent(Number(e.target.value))}
                className="w-full accent-[#C9A45C] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="mc-rate">{t.mortgage.interestRate}</label>
                  <span className="font-semibold text-[#0B1424] tabular-nums">{rate.toFixed(2)}%</span>
                </div>
                <input
                  id="mc-rate"
                  type="range"
                  min={2.5}
                  max={11}
                  step={0.05}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-[#C9A45C] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.mortgage.loanTerm}
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[10, 15, 20, 30].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setYears(yr)}
                      className={`h-9 rounded-lg text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                        years === yr
                          ? 'bg-[#0B1424] border-[#0B1424] text-[#C9A45C]'
                          : 'bg-[#F4F5F7] border-slate-200 text-slate-700 hover:border-[#C9A45C]'
                      }`}
                    >
                      {yr} {t.mortgage.yearsUnit}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Output Summary */}
          <div className="lg:col-span-5 bg-[#0B1424] text-white rounded-xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#C9A45C] mb-1">
                {t.mortgage.monthlyPayment}
              </p>
              <p className="font-display text-4xl sm:text-5xl font-semibold tabular-nums text-white mb-6">
                {formatUSD(calculation.monthlyPayment)}
                <span className="text-sm font-sans font-normal text-slate-400 ml-1">
                  {t.listings.perMonth}
                </span>
              </p>

              {/* Proportion Bar */}
              <div className="mb-6">
                <div className="h-2.5 w-full rounded-full overflow-hidden bg-white/15 flex">
                  <div
                    className="h-full bg-[#C9A45C]"
                    style={{ width: `${calculation.principalRatio}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 mt-2 tabular-nums">
                  <span>
                    {t.mortgage.principalShare}: {calculation.principalRatio.toFixed(0)}%
                  </span>
                  <span>
                    {t.mortgage.interestShare}: {(100 - calculation.principalRatio).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-4 text-sm tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">{t.mortgage.loanAmount}</span>
                  <span className="font-semibold">{formatUSD(calculation.loanAmount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">{t.mortgage.totalInterest}</span>
                  <span className="font-semibold text-[#C9A45C]">
                    {formatUSD(calculation.totalInterest)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-slate-200 font-medium">{t.mortgage.totalPayment}</span>
                  <span className="font-semibold text-white">
                    {formatUSD(calculation.totalPayment)}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 leading-relaxed">
              {t.mortgage.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
