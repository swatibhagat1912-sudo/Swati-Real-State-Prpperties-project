import React, { useState } from 'react';
import { Upload, CheckCircle2, Trash2, Calculator, Home } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { formatUSD } from './PropertyCard3D';
import { saveSellerListing } from '../lib/supabase';

interface SellPropertySectionProps {
  t: TranslationDictionary;
}

const CITY_PSF: Record<string, number> = {
  'Beverly Hills, CA': 1650,
  'New York, NY': 1950,
  'Miami, FL': 1250,
  'Austin, TX': 740,
  'Dallas, TX': 580,
  'Orlando, FL': 490,
};

export const SellPropertySection: React.FC<SellPropertySectionProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<'valuation' | 'list'>('valuation');

  // Valuation Estimator state
  const [valCity, setValCity] = useState('Beverly Hills, CA');
  const [valSqft, setValSqft] = useState('4500');
  const [valBeds, setValBeds] = useState('5');
  const [valCondition, setValCondition] = useState<'turnkey' | 'renovated' | 'custom'>('renovated');
  const [estimatedRange, setEstimatedRange] = useState<{ low: number; high: number } | null>(
    null
  );

  // Seller Listing Intake state
  const [address, setAddress] = useState('');
  const [askingPrice, setAskingPrice] = useState('');
  const [propType, setPropType] = useState('Luxury Villas');
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellerNotes, setSellerNotes] = useState('');
  const [uploadedPreviews, setUploadedPreviews] = useState<Array<{ name: string; url: string }>>([]);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCalculateValuation = (e: React.FormEvent) => {
    e.preventDefault();
    const basePsf = CITY_PSF[valCity] || 850;
    const sqft = Math.max(500, Number(valSqft) || 2500);
    const bedsBonus = 1 + Math.max(0, (Number(valBeds) || 3) - 3) * 0.04;
    const condMult =
      valCondition === 'custom' ? 1.24 : valCondition === 'renovated' ? 1.1 : 1.0;
    const mid = basePsf * sqft * bedsBonus * condMult;
    setEstimatedRange({
      low: Math.round((mid * 0.92) / 10000) * 10000,
      high: Math.round((mid * 1.08) / 10000) * 10000,
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 6);
    const items = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setUploadedPreviews((prev) => [...prev, ...items].slice(0, 6));
  };

  const removePreview = (idx: number) => {
    setUploadedPreviews((prev) => {
      const target = prev[idx];
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleSellerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!address.trim() || !sellerName.trim() || !sellerEmail.trim() || !sellerPhone.trim()) {
      setFormError(t.contact.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sellerEmail.trim())) {
      setFormError(t.contact.errEmail);
      return;
    }
    if (sellerPhone.replace(/\D/g, '').length < 7) {
      setFormError(t.contact.errPhone);
      return;
    }

    setIsSubmitting(true);
    const result = await saveSellerListing({
      property_address: address,
      asking_price: askingPrice,
      property_type: propType,
      seller_name: sellerName,
      seller_email: sellerEmail,
      seller_phone: sellerPhone,
      notes: sellerNotes,
      photo_count: uploadedPreviews.length,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(result.errorMessage || 'Unable to save listing inquiry right now.');
      return;
    }

    setFormSubmitted(true);
  };

  return (
    <section id="sell" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative & Tabs */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-widest text-[#9A742B]">
              {t.sell.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
              {t.sell.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{t.sell.subtitle}</p>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('valuation')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  activeTab === 'valuation'
                    ? 'bg-[#0B1424] border-[#0B1424] text-[#C9A45C]'
                    : 'bg-[#F4F5F7] border-slate-200 text-[#0B1424] hover:border-[#C9A45C]'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span>{t.sell.valuationTab}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  activeTab === 'list'
                    ? 'bg-[#0B1424] border-[#0B1424] text-[#C9A45C]'
                    : 'bg-[#F4F5F7] border-slate-200 text-[#0B1424] hover:border-[#C9A45C]'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>{t.sell.listPropertyTab}</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Studio */}
          <div className="lg:col-span-7 bg-[#F4F5F7] border border-slate-200 rounded-xl p-6 lg:p-8">
            {activeTab === 'valuation' ? (
              <form onSubmit={handleCalculateValuation} className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1424]">
                    {t.sell.valuationTitle}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{t.sell.valuationDesc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {t.sell.cityLabel}
                    </label>
                    <select
                      value={valCity}
                      onChange={(e) => setValCity(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    >
                      {Object.keys(CITY_PSF).map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {t.sell.sqftLabel}
                    </label>
                    <input
                      type="number"
                      min={500}
                      max={35000}
                      value={valSqft}
                      onChange={(e) => setValSqft(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {t.sell.bedsLabel}
                    </label>
                    <select
                      value={valBeds}
                      onChange={(e) => setValBeds(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm tabular-nums"
                    >
                      {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {t.sell.conditionLabel}
                    </label>
                    <select
                      value={valCondition}
                      onChange={(e) =>
                        setValCondition(e.target.value as 'turnkey' | 'renovated' | 'custom')
                      }
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    >
                      <option value="turnkey">{t.sell.condTurnkey}</option>
                      <option value="renovated">{t.sell.condRenovated}</option>
                      <option value="custom">{t.sell.condCustom}</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#0B1424] text-white text-sm font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer"
                  >
                    {t.sell.calculateValueBtn}
                  </button>
                  <span className="text-xs text-slate-500">{t.sell.valuationDisclaimer}</span>
                </div>

                {estimatedRange && (
                  <div className="mt-4 p-5 rounded-xl bg-[#0B1424] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#C9A45C] font-medium mb-1">
                        {t.sell.estimatedRange}
                      </p>
                      <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">
                        {formatUSD(estimatedRange.low)} — {formatUSD(estimatedRange.high)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('list')}
                      className="px-4 py-2 rounded-lg bg-[#C9A45C] text-[#0B1424] text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {t.sell.listPropertyTab}
                    </button>
                  </div>
                )}
              </form>
            ) : formSubmitted ? (
              <div className="p-6 rounded-xl bg-white border border-emerald-200 space-y-4">
                <div className="flex items-start gap-3 text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      {t.sell.listPropertyTab}
                    </h3>
                    <p className="text-sm text-slate-700 mt-1">
                      {t.sell.submitListingSuccess}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setAddress('');
                    setAskingPrice('');
                    setSellerNotes('');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0B1424] text-white text-xs font-medium cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSellerSubmit} className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#0B1424]">
                  {t.sell.listTitle}
                </h3>

                {formError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.addressLabel} *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.sell.addressPlaceholder}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.askingPriceLabel}
                    </label>
                    <input
                      type="text"
                      value={askingPrice}
                      onChange={(e) => setAskingPrice(e.target.value)}
                      placeholder={t.sell.askingPricePlaceholder}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.propertyTypeLabel}
                    </label>
                    <select
                      value={propType}
                      onChange={(e) => setPropType(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    >
                      <option value="Single Family Homes">{t.nav.singleFamilyHomes}</option>
                      <option value="Luxury Villas">{t.nav.luxuryVillas}</option>
                      <option value="Apartments / Condos">{t.nav.apartmentsCondos}</option>
                      <option value="Commercial Properties">{t.nav.commercial}</option>
                    </select>
                  </div>

                  {/* Photo Upload Preview */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.uploadPhotosLabel}
                    </label>
                    <label className="flex flex-col items-center justify-center border border-dashed border-slate-400 rounded-lg bg-white p-4 cursor-pointer hover:border-[#C9A45C] transition-colors">
                      <Upload className="w-5 h-5 text-[#C9A45C] mb-1.5" />
                      <span className="text-xs text-slate-600 text-center">
                        {t.sell.uploadHint}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>

                    {uploadedPreviews.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
                        {uploadedPreviews.map((item, idx) => (
                          <div
                            key={item.url}
                            className="relative aspect-square rounded-lg overflow-hidden border border-slate-300 group"
                          >
                            <img
                              src={item.url}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removePreview(idx)}
                              aria-label="Remove photo"
                              className="absolute top-1 right-1 w-6 h-6 rounded bg-[#0B1424]/80 text-white flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.sellerName} *
                    </label>
                    <input
                      type="text"
                      value={sellerName}
                      onChange={(e) => setSellerName(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.sellerEmail} *
                    </label>
                    <input
                      type="email"
                      value={sellerEmail}
                      onChange={(e) => setSellerEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.sellerPhone} *
                    </label>
                    <input
                      type="tel"
                      value={sellerPhone}
                      onChange={(e) => setSellerPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.sell.sellerNotes}
                    </label>
                    <input
                      type="text"
                      value={sellerNotes}
                      onChange={(e) => setSellerNotes(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-lg bg-[#C9A45C] text-[#0B1424] text-sm font-semibold hover:bg-[#D9B977] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? t.detail.savingVisitBtn : t.sell.submitListingBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
