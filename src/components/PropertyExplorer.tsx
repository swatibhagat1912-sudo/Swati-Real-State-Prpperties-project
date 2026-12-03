import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, RotateCcw, Search, Check } from 'lucide-react';
import {
  FilterState,
  Language,
  ListingStatus,
  Property,
  PropertyCategoryId,
  PropertyFeature,
  SortOption,
} from '../types/property';
import { TranslationDictionary } from '../i18n/translations';
import { PropertyCard3D } from './PropertyCard3D';

interface PropertyExplorerProps {
  properties: Property[];
  lang: Language;
  t: TranslationDictionary;
  filters: FilterState;
  onUpdateFilters: (next: FilterState) => void;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onViewDetails: (property: Property) => void;
  headingOverride?: string;
  subtitleOverride?: string;
  compactMode?: boolean;
}

const ALL_FEATURES: PropertyFeature[] = [
  'Swimming Pool',
  'Garden',
  'Smart Home',
  'Waterfront',
  'Mountain View',
  'Furnished',
  'Pet Friendly',
  'Parking',
  'New Construction',
];

export const defaultFilterState: FilterState = {
  query: '',
  status: 'All',
  category: 'All',
  minPrice: '',
  maxPrice: '',
  minBeds: '',
  minBaths: '',
  minSqft: '',
  minGarage: '',
  minYear: '',
  features: [],
  sortBy: 'popular',
};

export const PropertyExplorer: React.FC<PropertyExplorerProps> = ({
  properties,
  lang,
  t,
  filters,
  onUpdateFilters,
  favourites,
  onToggleFavourite,
  onViewDetails,
  headingOverride,
  subtitleOverride,
  compactMode = false,
}) => {
  const [draft, setDraft] = useState<FilterState>(filters);
  const [showAdvanced, setShowAdvanced] = useState(!compactMode);

  // Sync draft when external filter changes (e.g. Hero search or category card)
  React.useEffect(() => {
    setDraft(filters);
  }, [filters]);

  const toggleFeature = (feat: PropertyFeature) => {
    const exists = draft.features.includes(feat);
    const nextFeatures = exists
      ? draft.features.filter((f) => f !== feat)
      : [...draft.features, feat];
    const next = { ...draft, features: nextFeatures };
    setDraft(next);
    onUpdateFilters(next);
  };

  const applyFilters = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onUpdateFilters(draft);
  };

  const clearAll = () => {
    setDraft(defaultFilterState);
    onUpdateFilters(defaultFilterState);
  };

  const filteredProperties = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const minP = filters.minPrice ? Number(filters.minPrice) : null;
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : null;
    const minBeds = filters.minBeds ? Number(filters.minBeds) : null;
    const minBaths = filters.minBaths ? Number(filters.minBaths) : null;
    const minSqft = filters.minSqft ? Number(filters.minSqft) : null;
    const minGarage = filters.minGarage ? Number(filters.minGarage) : null;
    const minYear = filters.minYear ? Number(filters.minYear) : null;

    const list = properties.filter((p) => {
      if (filters.status !== 'All' && p.status !== filters.status) return false;
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (minP !== null && p.price < minP) return false;
      if (maxP !== null && p.price > maxP) return false;
      if (minBeds !== null && p.beds < minBeds) return false;
      if (minBaths !== null && p.baths < minBaths) return false;
      if (minSqft !== null && p.sqft < minSqft) return false;
      if (minGarage !== null && p.garage < minGarage) return false;
      if (minYear !== null && p.yearBuilt < minYear) return false;
      if (
        filters.features.length > 0 &&
        !filters.features.every((f) => p.features.includes(f))
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.titleHi} ${p.city} ${p.state} ${p.zip} ${p.categoryLabel} ${p.address}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'newest') return b.yearBuilt - a.yearBuilt;
      return b.popularityScore - a.popularityScore;
    });
  }, [properties, filters]);

  return (
    <section id="listings" className="py-16 lg:py-24 bg-[#F4F5F7]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#9A742B] mb-2">
              {t.listings.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
              {headingOverride || t.listings.title}
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              {subtitleOverride || t.listings.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowAdvanced((s) => !s)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-[#0B1424] hover:border-[#C9A45C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#C9A45C]" />
              <span>{t.filters.heading}</span>
            </button>
          </div>
        </div>

        {/* Clear Fictional Demo Disclaimer */}
        <p className="text-xs text-slate-500 mb-6 pb-4 border-b border-slate-200">
          {t.listings.demoNotice}
        </p>

        {/* Advanced Filter Panel */}
        {showAdvanced && (
          <form
            onSubmit={applyFilters}
            className="bg-white border border-slate-200 rounded-xl p-5 lg:p-6 mb-10 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Location Search */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  {t.hero.locationLabel}
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={draft.query}
                    onChange={(e) => {
                      const next = { ...draft, query: e.target.value };
                      setDraft(next);
                      onUpdateFilters(next);
                    }}
                    placeholder={t.filters.searchPlaceholder}
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-sm text-[#171C25] focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              {/* Listing Status */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  {t.filters.statusLabel}
                </label>
                <select
                  value={draft.status}
                  onChange={(e) => {
                    const next = { ...draft, status: e.target.value as 'All' | ListingStatus };
                    setDraft(next);
                    onUpdateFilters(next);
                  }}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-[#171C25] bg-white focus:outline-none focus:border-[#C9A45C]"
                >
                  <option value="All">{t.filters.allStatuses}</option>
                  <option value="For Sale">{t.listings.forSale}</option>
                  <option value="For Rent">{t.listings.forRent}</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  {t.filters.propertyType}
                </label>
                <select
                  value={draft.category}
                  onChange={(e) => {
                    const next = {
                      ...draft,
                      category: e.target.value as 'All' | PropertyCategoryId,
                    };
                    setDraft(next);
                    onUpdateFilters(next);
                  }}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-[#171C25] bg-white focus:outline-none focus:border-[#C9A45C]"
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

              {/* Sort By */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  {t.filters.sortByLabel}
                </label>
                <select
                  value={draft.sortBy}
                  onChange={(e) => {
                    const next = { ...draft, sortBy: e.target.value as SortOption };
                    setDraft(next);
                    onUpdateFilters(next);
                  }}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-[#171C25] bg-white focus:outline-none focus:border-[#C9A45C]"
                >
                  <option value="popular">{t.filters.sortPopular}</option>
                  <option value="price-asc">{t.filters.sortPriceAsc}</option>
                  <option value="price-desc">{t.filters.sortPriceDesc}</option>
                  <option value="newest">{t.filters.sortNewest}</option>
                </select>
              </div>
            </div>

            {/* Numeric Specs Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.minPrice}
                </label>
                <input
                  type="number"
                  min={0}
                  value={draft.minPrice}
                  onChange={(e) => setDraft({ ...draft, minPrice: e.target.value })}
                  placeholder="0"
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.maxPrice}
                </label>
                <input
                  type="number"
                  min={0}
                  value={draft.maxPrice}
                  onChange={(e) => setDraft({ ...draft, maxPrice: e.target.value })}
                  placeholder="25000000"
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.bedrooms}
                </label>
                <select
                  value={draft.minBeds}
                  onChange={(e) => setDraft({ ...draft, minBeds: e.target.value })}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-sm bg-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                >
                  <option value="">{t.hero.any}</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                  <option value="6">6+</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.bathrooms}
                </label>
                <select
                  value={draft.minBaths}
                  onChange={(e) => setDraft({ ...draft, minBaths: e.target.value })}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-sm bg-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                >
                  <option value="">{t.hero.any}</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                  <option value="6">6+</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.minSqft}
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={draft.minSqft}
                  onChange={(e) => setDraft({ ...draft, minSqft: e.target.value })}
                  placeholder="3000"
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.garageSpaces}
                </label>
                <select
                  value={draft.minGarage}
                  onChange={(e) => setDraft({ ...draft, minGarage: e.target.value })}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-sm bg-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                >
                  <option value="">{t.hero.any}</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {t.filters.yearBuilt}
                </label>
                <select
                  value={draft.minYear}
                  onChange={(e) => setDraft({ ...draft, minYear: e.target.value })}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-sm bg-white tabular-nums focus:outline-none focus:border-[#C9A45C]"
                >
                  <option value="">{t.hero.any}</option>
                  <option value="2023">2023+</option>
                  <option value="2024">2024+</option>
                  <option value="2025">2025+</option>
                </select>
              </div>
            </div>

            {/* Interactive Feature Filter Buttons */}
            <div>
              <p className="text-xs font-medium text-slate-600 mb-2">
                {t.filters.featuresLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {ALL_FEATURES.map((feat) => {
                  const active = draft.features.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0B1424] border-[#0B1424] text-[#C9A45C]'
                          : 'bg-[#F4F5F7] border-slate-200 text-slate-700 hover:border-[#C9A45C]'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                      <span>{t.filters.featureNames[feat]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500 tabular-nums">
                {t.listings.showingCount}{' '}
                <strong className="text-[#0B1424]">{filteredProperties.length}</strong> /{' '}
                {properties.length}
              </p>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.filters.clearBtn}</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#0B1424] text-white text-xs font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.filters.applyBtn}</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Dynamic Results Grid */}
        {filteredProperties.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#0B1424] mb-2">
              {t.listings.noResultsTitle}
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
              {t.listings.noResultsBody}
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="px-5 py-2.5 rounded-lg bg-[#0B1424] text-white text-sm font-medium hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer"
            >
              {t.listings.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard3D
                key={property.id}
                property={property}
                lang={lang}
                t={t}
                isFavourite={favourites.includes(property.id)}
                onToggleFavourite={onToggleFavourite}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
