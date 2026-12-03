import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { demoProperties } from './data/properties';
import { translations } from './i18n/translations';
import {
  ActivePage,
  FilterState,
  Language,
  Property,
  PropertyCategoryId,
} from './types/property';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArchitecturalVilla3D } from './components/ArchitecturalVilla3D';
import { PropertyCategoriesSection } from './components/PropertyCategoriesSection';
import { PropertyExplorer, defaultFilterState } from './components/PropertyExplorer';
import { PropertyDetailsView } from './components/PropertyDetailsView';
import { CommercialSection } from './components/CommercialSection';
import { SellPropertySection } from './components/SellPropertySection';
import { MortgageCalculator } from './components/MortgageCalculator';
import { AgentsAndTestimonials } from './components/AgentsAndTestimonials';
import { ContactSection } from './components/ContactSection';
import { AuthModal, FavouritesDrawer, Footer } from './components/FooterAndModals';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('swati_lang');
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [filters, setFilters] = useState<FilterState>(defaultFilterState);
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('swati_favourites');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [demoUser, setDemoUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const saved = localStorage.getItem('swati_demo_user');
      return saved ? (JSON.parse(saved) as { name: string; email: string }) : null;
    } catch {
      return null;
    }
  });

  const [favouritesOpen, setFavouritesOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [contactContext, setContactContext] = useState<string>('');

  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem('swati_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description);
    }
  }, [lang, t]);

  useEffect(() => {
    try {
      localStorage.setItem('swati_favourites', JSON.stringify(favourites));
    } catch {
      // ignore
    }
  }, [favourites]);

  const toggleFavourite = (id: string) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const favouriteProperties = useMemo(
    () => demoProperties.filter((p) => favourites.includes(p.id)),
    [favourites]
  );

  const scrollToElement = (id: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigate = (page: ActivePage, categoryFilter?: PropertyCategoryId | 'All') => {
    setSelectedProperty(null);

    if (page === 'about') {
      setActivePage('home');
      scrollToElement('about');
      return;
    }

    if (page === 'contact') {
      if (activePage === 'property-detail') {
        setActivePage('home');
      }
      scrollToElement('contact');
      return;
    }

    if (page === 'buy') {
      setFilters({
        ...defaultFilterState,
        status: 'For Sale',
        category: categoryFilter || 'All',
      });
      setActivePage('buy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'rent') {
      setFilters({
        ...defaultFilterState,
        status: 'For Rent',
        category: categoryFilter || 'All',
      });
      setActivePage('rent');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'commercial') {
      setFilters({
        ...defaultFilterState,
        category: categoryFilter && categoryFilter !== 'All' ? categoryFilter : 'All',
      });
      setActivePage('commercial');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'luxury' || page === 'developments') {
      setFilters(defaultFilterState);
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'sell') {
      setActivePage('sell');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setFilters(defaultFilterState);
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroSearch = (params: {
    mode: 'buy' | 'rent';
    query: string;
    category: 'All' | PropertyCategoryId;
    minPrice: string;
    maxPrice: string;
    minBeds: string;
    minBaths: string;
  }) => {
    setFilters({
      ...defaultFilterState,
      status: params.mode === 'rent' ? 'For Rent' : 'For Sale',
      query: params.query,
      category: params.category,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      minBeds: params.minBeds,
      minBaths: params.minBaths,
    });
    setActivePage(params.mode === 'rent' ? 'rent' : 'buy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId: PropertyCategoryId) => {
    setFilters({
      ...defaultFilterState,
      category: categoryId,
    });
    setActivePage('buy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
    setActivePage('property-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactAgent = (agentName: string, propertyTitle?: string) => {
    const note = propertyTitle
      ? `Consultation request for ${agentName} regarding "${propertyTitle}".`
      : `Consultation request for advisor ${agentName}.`;
    setContactContext(note);
    if (activePage === 'property-detail') {
      setSelectedProperty(null);
      setActivePage('home');
    }
    scrollToElement('contact');
  };

  const handleLogin = (user: { name: string; email: string }) => {
    setDemoUser(user);
    try {
      localStorage.setItem('swati_demo_user', JSON.stringify(user));
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setDemoUser(null);
    try {
      localStorage.removeItem('swati_demo_user');
    } catch {
      // ignore
    }
  };

  const pageProperties = useMemo(() => {
    if (activePage === 'luxury') {
      return demoProperties.filter((p) => p.isLuxury);
    }
    if (activePage === 'developments') {
      return demoProperties.filter((p) => p.isNewDevelopment);
    }
    if (activePage === 'commercial') {
      return demoProperties.filter((p) => p.isCommercial);
    }
    return demoProperties;
  }, [activePage]);

  const pageHeaderCopy = useMemo(() => {
    if (activePage === 'buy') {
      return { title: t.nav.buy, subtitle: t.listings.subtitle };
    }
    if (activePage === 'rent') {
      return { title: t.nav.rent, subtitle: t.listings.subtitle };
    }
    if (activePage === 'luxury') {
      return { title: t.nav.luxuryHomes, subtitle: t.hero.subtitle };
    }
    if (activePage === 'developments') {
      return { title: t.nav.newDevelopments, subtitle: t.hero.subtitle };
    }
    return { title: t.listings.title, subtitle: t.listings.subtitle };
  }, [activePage, t]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171C25]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        t={t}
        activePage={activePage}
        onNavigate={handleNavigate}
        favouritesCount={favourites.length}
        onOpenFavourites={() => setFavouritesOpen(true)}
        onOpenSearch={() => {
          setSelectedProperty(null);
          if (activePage === 'home') {
            scrollToElement('listings');
          } else {
            setActivePage('buy');
            scrollToElement('listings');
          }
        }}
        onOpenAuth={() => setAuthOpen(true)}
        demoUser={demoUser}
      />

      <main className="flex-1">
        {activePage === 'property-detail' && selectedProperty ? (
          <PropertyDetailsView
            property={selectedProperty}
            lang={lang}
            t={t}
            isFavourite={favourites.includes(selectedProperty.id)}
            onToggleFavourite={toggleFavourite}
            onBack={() => handleNavigate('buy')}
            onSelectProperty={handleViewDetails}
            onContactAgent={handleContactAgent}
          />
        ) : activePage === 'buy' ||
          activePage === 'rent' ||
          activePage === 'luxury' ||
          activePage === 'developments' ? (
          <>
            <div className="bg-[#0B1424] text-white py-10 border-b border-white/10">
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:underline mb-3 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{t.nav.home}</span>
                  </button>
                  <h1 className="font-display text-3xl md:text-5xl font-semibold">
                    {pageHeaderCopy.title}
                  </h1>
                  <p className="text-sm md:text-base text-slate-300 mt-2 max-w-2xl">
                    {pageHeaderCopy.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <PropertyExplorer
              properties={pageProperties}
              lang={lang}
              t={t}
              filters={filters}
              onUpdateFilters={setFilters}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              onViewDetails={handleViewDetails}
              headingOverride={pageHeaderCopy.title}
              subtitleOverride={pageHeaderCopy.subtitle}
            />

            <MortgageCalculator t={t} />
            <ContactSection lang={lang} t={t} prefilledContext={contactContext} />
          </>
        ) : activePage === 'sell' ? (
          <>
            <div className="bg-[#0B1424] text-white py-10 border-b border-white/10">
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:underline mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{t.nav.home}</span>
                </button>
                <h1 className="font-display text-3xl md:text-5xl font-semibold">
                  {t.nav.sell}
                </h1>
              </div>
            </div>
            <SellPropertySection t={t} />
            <AgentsAndTestimonials lang={lang} t={t} onContactAgent={handleContactAgent} />
            <ContactSection lang={lang} t={t} prefilledContext={contactContext} />
          </>
        ) : activePage === 'commercial' ? (
          <>
            <div className="bg-[#0B1424] text-white pt-10 pb-2 border-b border-white/10">
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{t.nav.home}</span>
                </button>
              </div>
            </div>
            <CommercialSection
              lang={lang}
              t={t}
              onViewDetails={handleViewDetails}
              onExploreAllCommercial={() => scrollToElement('listings')}
            />
            <PropertyExplorer
              properties={pageProperties}
              lang={lang}
              t={t}
              filters={filters}
              onUpdateFilters={setFilters}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              onViewDetails={handleViewDetails}
              headingOverride={t.nav.commercial}
              subtitleOverride={t.commercial.subtitle}
            />
            <ContactSection lang={lang} t={t} prefilledContext={contactContext} />
          </>
        ) : (
          /* Home Flagship Experience */
          <>
            <HeroSection
              lang={lang}
              t={t}
              onHeroSearch={handleHeroSearch}
              onGoToSell={() => handleNavigate('sell')}
              onViewProperty={handleViewDetails}
            />

            {/* Interactive 3D Architectural Showcase Band */}
            <section className="py-16 lg:py-24 bg-[#0B1424] text-white">
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
                <div className="max-w-3xl mb-10">
                  <p className="text-xs font-semibold tracking-widest text-[#C9A45C] mb-2">
                    {t.studio3d.sectionKicker}
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-white text-balance">
                    {t.studio3d.sectionTitle}
                  </h2>
                  <p className="mt-3 text-base text-slate-300 leading-relaxed">
                    {t.studio3d.sectionSubtitle}
                  </p>
                </div>

                <ArchitecturalVilla3D t={t} />
              </div>
            </section>

            {/* 10 Property Type Categories */}
            <PropertyCategoriesSection
              lang={lang}
              t={t}
              onSelectCategory={handleSelectCategory}
            />

            {/* Featured Properties & Dynamic Search */}
            <PropertyExplorer
              properties={demoProperties}
              lang={lang}
              t={t}
              filters={filters}
              onUpdateFilters={setFilters}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              onViewDetails={handleViewDetails}
              compactMode
            />

            {/* Commercial Real Estate Division */}
            <CommercialSection
              lang={lang}
              t={t}
              onViewDetails={handleViewDetails}
              onExploreAllCommercial={() => handleNavigate('commercial')}
            />

            {/* Sell Property Landing Studio */}
            <SellPropertySection t={t} />

            {/* Mortgage Calculator */}
            <MortgageCalculator t={t} />

            {/* About Us, Agents & Sample Testimonials */}
            <AgentsAndTestimonials lang={lang} t={t} onContactAgent={handleContactAgent} />

            {/* Contact & Lead Generation */}
            <ContactSection lang={lang} t={t} prefilledContext={contactContext} />
          </>
        )}
      </main>

      <Footer t={t} onNavigate={handleNavigate} />

      <FavouritesDrawer
        open={favouritesOpen}
        onClose={() => setFavouritesOpen(false)}
        favourites={favouriteProperties}
        lang={lang}
        t={t}
        onRemoveFavourite={toggleFavourite}
        onClearAll={() => setFavourites([])}
        onViewProperty={handleViewDetails}
        onBrowse={() => handleNavigate('buy')}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        t={t}
        demoUser={demoUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </div>
  );
}
