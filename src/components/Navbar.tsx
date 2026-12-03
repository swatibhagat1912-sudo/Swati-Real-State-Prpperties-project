import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Heart,
  Search,
  User,
  Menu,
  X,
  Globe,
} from 'lucide-react';
import { ActivePage, Language, PropertyCategoryId } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDictionary;
  activePage: ActivePage;
  onNavigate: (page: ActivePage, categoryFilter?: PropertyCategoryId | 'All') => void;
  favouritesCount: number;
  onOpenFavourites: () => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  demoUser: { name: string; email: string } | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  t,
  activePage,
  onNavigate,
  favouritesCount,
  onOpenFavourites,
  onOpenSearch,
  onOpenAuth,
  demoUser,
}) => {
  const [openDropdown, setOpenDropdown] = useState<'buy' | 'rent' | 'commercial' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (page: ActivePage, cat?: PropertyCategoryId | 'All') => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(page, cat);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#0B1424]/92 backdrop-blur-md border-b border-white/10 text-white"
    >
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark (single-line, zero subtitle clutter) */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-lg lg:text-xl font-semibold tracking-wider text-white hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.brand.name}
        </button>

        {/* Zone 2: Desktop Navigation with Dropdowns */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-200"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'home'
                ? 'border-[#C9A45C] text-white'
                : 'border-transparent hover:text-[#C9A45C]'
            }`}
          >
            {t.nav.home}
          </button>

          {/* Buy Property Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'buy' ? null : 'buy')}
              aria-expanded={openDropdown === 'buy'}
              className={`inline-flex items-center gap-1 py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'buy'
                  ? 'border-[#C9A45C] text-white'
                  : 'border-transparent hover:text-[#C9A45C]'
              }`}
            >
              <span>{t.nav.buy}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#C9A45C]" />
            </button>
            {openDropdown === 'buy' && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl bg-[#0B1424] border border-white/15 shadow-2xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('buy', 'All')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.allBuyHomes}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('buy', 'single-family')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.singleFamilyHomes}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('buy', 'luxury-villas')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.luxuryVillas}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('developments')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.newDevelopments}
                </button>
              </div>
            )}
          </div>

          {/* Rent Property Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'rent' ? null : 'rent')}
              aria-expanded={openDropdown === 'rent'}
              className={`inline-flex items-center gap-1 py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'rent'
                  ? 'border-[#C9A45C] text-white'
                  : 'border-transparent hover:text-[#C9A45C]'
              }`}
            >
              <span>{t.nav.rent}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#C9A45C]" />
            </button>
            {openDropdown === 'rent' && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl bg-[#0B1424] border border-white/15 shadow-2xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('rent', 'All')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.rent}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('rent', 'apartments-condos')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.apartmentsCondos}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('rent', 'townhouses')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.townhouses}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('rent', 'vacation-homes')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.vacationHomes}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('sell')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'sell'
                ? 'border-[#C9A45C] text-white'
                : 'border-transparent hover:text-[#C9A45C]'
            }`}
          >
            {t.nav.sell}
          </button>

          {/* Commercial Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'commercial' ? null : 'commercial')
              }
              aria-expanded={openDropdown === 'commercial'}
              className={`inline-flex items-center gap-1 py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'commercial'
                  ? 'border-[#C9A45C] text-white'
                  : 'border-transparent hover:text-[#C9A45C]'
              }`}
            >
              <span>{t.nav.commercial}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#C9A45C]" />
            </button>
            {openDropdown === 'commercial' && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl bg-[#0B1424] border border-white/15 shadow-2xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => handleLinkClick('commercial', 'commercial')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.commercial}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('commercial', 'office-spaces')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.officeSpaces}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('commercial', 'All')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.retailSpaces}
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('commercial', 'All')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-white/5 hover:text-[#C9A45C] cursor-pointer"
                >
                  {t.nav.investmentEstates}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('luxury')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'luxury'
                ? 'border-[#C9A45C] text-white'
                : 'border-transparent hover:text-[#C9A45C]'
            }`}
          >
            {t.nav.luxuryHomes}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('developments')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'developments'
                ? 'border-[#C9A45C] text-white'
                : 'border-transparent hover:text-[#C9A45C]'
            }`}
          >
            {t.nav.newDevelopments}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'about'
                ? 'border-[#C9A45C] text-white'
                : 'border-transparent hover:text-[#C9A45C]'
            }`}
          >
            {t.nav.about}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'contact'
                ? 'border-[#C9A45C] text-white'
                : 'border-transparent hover:text-[#C9A45C]'
            }`}
          >
            {t.nav.contact}
          </button>
        </nav>

        {/* Zone 3: Functional Utilities + Primary CTA */}
        <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            title={t.nav.searchProperty}
            aria-label={t.nav.searchProperty}
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-200 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenFavourites}
            title={t.nav.favourites}
            aria-label={t.nav.favourites}
            className="relative inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-white/15 text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Heart className={`w-4 h-4 ${favouritesCount > 0 ? 'text-[#C9A45C] fill-[#C9A45C]' : ''}`} />
            <span className="tabular-nums">{favouritesCount}</span>
          </button>

          {/* Language Switcher: English | हिन्दी */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#C9A45C] text-[#0B1424]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('hi')}
              className={`px-2 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'hi'
                  ? 'bg-[#C9A45C] text-[#0B1424]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden md:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-white/15 text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <User className="w-3.5 h-3.5" />
            <span className="max-w-[96px] truncate">
              {demoUser ? demoUser.name.split(' ')[0] : t.nav.loginSignUp}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center h-9 px-4 rounded-lg bg-[#C9A45C] text-[#0B1424] text-xs font-semibold hover:bg-[#D9B977] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.nav.getInTouch}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="xl:hidden w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-white hover:border-[#C9A45C] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#0B1424] border-t border-white/10 px-5 py-5 space-y-2 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(
              [
                ['home', t.nav.home],
                ['buy', t.nav.buy],
                ['rent', t.nav.rent],
                ['sell', t.nav.sell],
                ['commercial', t.nav.commercial],
                ['luxury', t.nav.luxuryHomes],
                ['developments', t.nav.newDevelopments],
                ['about', t.nav.about],
                ['contact', t.nav.contact],
              ] as Array<[ActivePage, string]>
            ).map(([pageKey, label]) => (
              <button
                key={pageKey}
                type="button"
                onClick={() => handleLinkClick(pageKey)}
                className={`text-left px-4 py-3 rounded-lg text-sm font-medium border cursor-pointer ${
                  activePage === pageKey
                    ? 'border-[#C9A45C] bg-[#C9A45C]/10 text-[#C9A45C]'
                    : 'border-white/10 text-slate-200 hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-xs font-medium text-white cursor-pointer"
            >
              <User className="w-4 h-4 text-[#C9A45C]" />
              <span>{demoUser ? demoUser.name : t.nav.loginSignUp}</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeLang(lang === 'en' ? 'hi' : 'en')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-xs font-medium text-white cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#C9A45C]" />
              <span>{lang === 'en' ? 'हिन्दी में देखें' : 'Switch to English'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#C9A45C] text-[#0B1424] text-xs font-semibold cursor-pointer"
            >
              {t.nav.getInTouch}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
