import React, { useMemo, useState } from 'react';
import { Building2, ArrowUpRight, MapPin, Maximize2 } from 'lucide-react';
import { commercialCategories, demoProperties } from '../data/properties';
import { Language, Property } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';
import { formatUSD } from './PropertyCard3D';

interface CommercialSectionProps {
  lang: Language;
  t: TranslationDictionary;
  onViewDetails: (property: Property) => void;
  onExploreAllCommercial: () => void;
}

export const CommercialSection: React.FC<CommercialSectionProps> = ({
  lang,
  t,
  onViewDetails,
  onExploreAllCommercial,
}) => {
  const [selectedCity, setSelectedCity] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');
  const [minSqft, setMinSqft] = useState('');

  const commercialAssets = useMemo(() => {
    return demoProperties.filter((p) => {
      if (!p.isCommercial) return false;
      if (selectedCity !== 'All' && p.city !== selectedCity) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (minSqft && p.sqft < Number(minSqft)) return false;
      return true;
    });
  }, [selectedCity, maxPrice, minSqft]);

  return (
    <section id="commercial" className="py-16 lg:py-24 bg-[#0B1424] text-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#C9A45C] mb-2">
              {t.commercial.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white text-balance">
              {t.commercial.title}
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              {t.commercial.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreAllCommercial}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#C9A45C] text-[#C9A45C] text-xs font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.commercial.exploreCommercial}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 7 Commercial Asset Classes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {commercialCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="p-5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#C9A45C]/60 transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span className="tabular-nums font-mono text-[#C9A45C]">
                  0{idx + 1}
                </span>
                <span className="tabular-nums">
                  {t.commercial.avgCapRate}: {cat.capRate}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                {lang === 'hi' ? cat.nameHi : cat.nameEn}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'hi' ? cat.descriptionHi : cat.descriptionEn}
              </p>
            </div>
          ))}
        </div>

        {/* Commercial Location, Price, Area Filters */}
        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">
                {t.commercial.filterLocation}
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-[#0B1424] border border-white/20 text-sm text-white focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="All">{t.commercial.allLocations}</option>
                <option value="Dallas">Dallas, TX</option>
                <option value="Miami">Miami, FL</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">
                {t.commercial.filterMaxPrice}
              </label>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-[#0B1424] border border-white/20 text-sm text-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="">{t.hero.any}</option>
                <option value="5000000">$5,000,000</option>
                <option value="15000000">$15,000,000</option>
                <option value="25000000">$25,000,000</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">
                {t.commercial.filterMinSqft}
              </label>
              <select
                value={minSqft}
                onChange={(e) => setMinSqft(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-[#0B1424] border border-white/20 text-sm text-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="">{t.hero.any}</option>
                <option value="5000">5,000+ Sq Ft</option>
                <option value="10000">10,000+ Sq Ft</option>
                <option value="40000">40,000+ Sq Ft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Matching Commercial Assets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {commercialAssets.map((asset) => {
            const title = lang === 'hi' ? asset.titleHi : asset.title;
            const sub = lang === 'hi' ? asset.commercialSubTypeHi : asset.commercialSubType;
            return (
              <div
                key={asset.id}
                className="flex flex-col sm:flex-row bg-[#171C25] border border-white/10 rounded-xl overflow-hidden hover:border-[#C9A45C]/70 transition-colors"
              >
                <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto relative bg-[#0B1424]">
                  <img
                    src={asset.images[0]}
                    alt={title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:w-3/5 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#C9A45C] mb-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{sub || t.nav.commercial}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white mb-1">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                      <span>
                        {asset.city}, {asset.state}
                      </span>
                    </p>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {lang === 'hi' ? asset.descriptionHi : asset.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-white tabular-nums">
                        {formatUSD(asset.price)}
                      </p>
                      <p className="text-[11px] text-slate-400 inline-flex items-center gap-1 tabular-nums">
                        <Maximize2 className="w-3 h-3" />
                        <span>
                          {asset.sqft.toLocaleString('en-US')} {t.listings.sqft}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onViewDetails(asset)}
                      className="px-4 py-2 rounded-lg bg-[#C9A45C] text-[#0B1424] text-xs font-semibold hover:bg-[#D9B977] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.commercial.viewAsset}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
