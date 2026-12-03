import React, { useState } from 'react';
import { ArrowRight, MapPin, Search, Sparkles } from 'lucide-react';
import { HERO_IMAGE, demoProperties } from '../data/properties';
import { Language, Property, PropertyCategoryId } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';

interface HeroSectionProps {
  lang: Language;
  t: TranslationDictionary;
  onHeroSearch: (params: {
    mode: 'buy' | 'rent';
    query: string;
    category: 'All' | PropertyCategoryId;
    minPrice: string;
    maxPrice: string;
    minBeds: string;
    minBaths: string;
  }) => void;
  onGoToSell: () => void;
  onViewProperty: (property: Property) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  t,
  onHeroSearch,
  onGoToSell,
  onViewProperty,
}) => {
  const [mode, setMode] = useState<'buy' | 'rent' | 'sell'>('buy');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | PropertyCategoryId>('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minBeds, setMinBeds] = useState('');
  const [minBaths, setMinBaths] = useState('');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'sell') {
      onGoToSell();
      return;
    }
    onHeroSearch({
      mode,
      query,
      category,
      minPrice,
      maxPrice,
      minBeds,
      minBaths,
    });
  };

  const signatureProperty = demoProperties[0];

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-[780px] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#0B1424] text-white"
    >
      {/* Full-bleed Architectural Hero Backdrop */}
      <img
        src={HERO_IMAGE}
        alt="SWATI PROPERTIES Sunset Beverly Hills Mansion"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.03] transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${-parallax.x * 0.45}px, ${-parallax.y * 0.45}px, 0) scale(1.04)`,
        }}
      />

      {/* Measured Contrast Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/95 via-[#0B1424]/75 to-[#0B1424]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-transparent to-[#0B1424]/50" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Column: Editorial Headline & Search Panel */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs md:text-sm font-medium tracking-widest text-[#C9A45C]">
              {t.brand.tagline}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.1] tracking-tight text-white text-balance max-w-3xl">
              {t.hero.headline}
            </h1>

            <p className="text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Interactive Search Console */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 bg-[#0B1424]/92 border border-white/15 rounded-xl p-4 sm:p-5 shadow-2xl max-w-4xl"
            >
              {/* Mode Tabs: Buy / Rent / Sell */}
              <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg w-fit mb-4">
                {(
                  [
                    ['buy', t.hero.modeBuy],
                    ['rent', t.hero.modeRent],
                    ['sell', t.hero.modeSell],
                  ] as const
                ).map(([mKey, mLabel]) => (
                  <button
                    key={mKey}
                    type="button"
                    onClick={() => setMode(mKey)}
                    className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      mode === mKey
                        ? 'bg-[#C9A45C] text-[#0B1424]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mLabel}
                  </button>
                ))}
              </div>

              {mode === 'sell' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
                  <p className="text-sm text-slate-200 max-w-xl leading-relaxed">
                    {t.hero.sellCtaHint}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C9A45C] text-[#0B1424] text-sm font-semibold hover:bg-[#D9B977] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.startValuationBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                    <div className="lg:col-span-2">
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        {t.hero.locationLabel}
                      </label>
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t.hero.locationPlaceholder}
                        className="w-full h-10 px-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#C9A45C]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        {t.hero.typeLabel}
                      </label>
                      <select
                        value={category}
                        onChange={(e) =>
                          setCategory(e.target.value as 'All' | PropertyCategoryId)
                        }
                        className="w-full h-10 px-2.5 rounded-lg bg-[#111D33] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C9A45C]"
                      >
                        <option value="All">{t.hero.allTypes}</option>
                        <option value="single-family">{t.nav.singleFamilyHomes}</option>
                        <option value="luxury-villas">{t.nav.luxuryVillas}</option>
                        <option value="apartments-condos">{t.nav.apartmentsCondos}</option>
                        <option value="townhouses">{t.nav.townhouses}</option>
                        <option value="commercial">{t.nav.commercial}</option>
                        <option value="office-spaces">{t.nav.officeSpaces}</option>
                        <option value="vacation-homes">{t.nav.vacationHomes}</option>
                        <option value="new-construction">{t.nav.newDevelopments}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        {t.hero.minPriceLabel}
                      </label>
                      <select
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="w-full h-10 px-2.5 rounded-lg bg-[#111D33] border border-white/15 text-sm text-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                      >
                        <option value="">{t.hero.any}</option>
                        <option value="5000">$5,000</option>
                        <option value="1000000">$1,000,000</option>
                        <option value="5000000">$5,000,000</option>
                        <option value="10000000">$10,000,000</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        {t.hero.maxPriceLabel}
                      </label>
                      <select
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-full h-10 px-2.5 rounded-lg bg-[#111D33] border border-white/15 text-sm text-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                      >
                        <option value="">{t.hero.any}</option>
                        <option value="30000">$30,000</option>
                        <option value="6000000">$6,000,000</option>
                        <option value="12000000">$12,000,000</option>
                        <option value="25000000">$25,000,000</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">
                          {t.hero.bedsLabel}
                        </label>
                        <select
                          value={minBeds}
                          onChange={(e) => setMinBeds(e.target.value)}
                          className="w-full h-10 px-2 rounded-lg bg-[#111D33] border border-white/15 text-sm text-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                        >
                          <option value="">{t.hero.any}</option>
                          <option value="3">3+</option>
                          <option value="4">4+</option>
                          <option value="5">5+</option>
                          <option value="6">6+</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">
                          {t.hero.bathsLabel}
                        </label>
                        <select
                          value={minBaths}
                          onChange={(e) => setMinBaths(e.target.value)}
                          className="w-full h-10 px-2 rounded-lg bg-[#111D33] border border-white/15 text-sm text-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                        >
                          <option value="">{t.hero.any}</option>
                          <option value="3">3+</option>
                          <option value="4">4+</option>
                          <option value="5">5+</option>
                          <option value="6">6+</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-slate-400 hidden sm:inline">
                      {t.brand.demoBanner}
                    </span>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#C9A45C] text-[#0B1424] text-sm font-semibold hover:bg-[#D9B977] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Search className="w-4 h-4" />
                      <span>{t.hero.exploreBtn}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Floating 3D Parallax Showcase Card */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div
              onClick={() => onViewProperty(signatureProperty)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onViewProperty(signatureProperty);
                }
              }}
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) rotateY(${
                  -parallax.x * 0.25
                }deg) rotateX(${parallax.y * 0.25}deg)`,
              }}
              className="w-full max-w-sm bg-[#0B1424]/90 border border-[#C9A45C]/40 rounded-xl overflow-hidden shadow-2xl transition-transform duration-200 ease-out hover:border-[#C9A45C] cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={signatureProperty.images[0]}
                  alt={t.hero.featuredCardTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-lg font-semibold tabular-nums">
                    {t.hero.featuredCardPrice}
                  </span>
                  <span className="text-xs text-[#C9A45C] tabular-nums">
                    6 {t.listings.beds} · 9,400 {t.listings.sqft}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-medium text-[#C9A45C] mb-1 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>{t.hero.featuredCardKicker}</span>
                </p>
                <h2 className="font-display text-lg font-semibold text-white">
                  {lang === 'hi' ? signatureProperty.titleHi : t.hero.featuredCardTitle}
                </h2>
                <p className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                  <span>{t.hero.featuredCardLocation}</span>
                </p>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-medium text-[#C9A45C]">
                  <span>{t.hero.viewResidence}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
