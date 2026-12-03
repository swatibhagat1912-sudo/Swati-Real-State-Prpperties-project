import React, { useState } from 'react';
import { X, Trash2, ArrowRight, Heart, UserCheck } from 'lucide-react';
import { ActivePage, Language, Property, PropertyCategoryId } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';
import { formatUSD } from './PropertyCard3D';

interface FooterProps {
  t: TranslationDictionary;
  onNavigate: (page: ActivePage, category?: PropertyCategoryId | 'All') => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigate }) => {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  return (
    <footer className="bg-[#0B1424] text-slate-300 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-display text-2xl font-semibold tracking-wider text-white">
              {t.brand.name}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs font-medium text-slate-300">
              {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map((network) => (
                <a
                  key={network}
                  href={`#${network.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-[#C9A45C] transition-colors"
                >
                  {network}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#C9A45C] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['home', t.nav.home],
                  ['buy', t.hero.modeBuy],
                  ['rent', t.hero.modeRent],
                  ['sell', t.hero.modeSell],
                  ['commercial', t.nav.commercial],
                  ['about', t.nav.about],
                  ['contact', t.nav.contact],
                ] as Array<[ActivePage, string]>
              ).map(([pageKey, label]) => (
                <li key={pageKey}>
                  <button
                    type="button"
                    onClick={() => onNavigate(pageKey)}
                    className="hover:text-[#C9A45C] transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#C9A45C] uppercase">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['luxury', undefined, t.nav.luxuryHomes],
                  ['rent', 'apartments-condos', t.nav.apartmentsCondos],
                  ['buy', 'apartments-condos', 'Condos'],
                  ['rent', 'townhouses', t.nav.townhouses],
                  ['commercial', 'commercial', t.nav.commercial],
                ] as Array<[ActivePage, PropertyCategoryId | undefined, string]>
              ).map(([page, cat, label]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page, cat)}
                    className="hover:text-[#C9A45C] transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#C9A45C] uppercase">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2 text-sm text-slate-400">
              <p>{t.footer.emailPlaceholder}</p>
              <p className="tabular-nums">{t.footer.phonePlaceholder}</p>
              <p>{t.footer.addressPlaceholder}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-[#C9A45C] cursor-pointer"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-[#C9A45C] cursor-pointer"
            >
              {t.footer.terms}
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('cookies')}
              className="hover:text-[#C9A45C] cursor-pointer"
            >
              {t.footer.cookies}
            </button>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div className="fixed inset-0 z-50 bg-[#0B1424]/80 flex items-center justify-center p-4">
          <div className="bg-white text-[#171C25] rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#0B1424]">
                {legalDoc === 'privacy'
                  ? t.footer.privacy
                  : legalDoc === 'terms'
                  ? t.footer.terms
                  : t.footer.cookies}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.brand.name} operates this interactive platform as a product demonstration. Favourites
              and preferences are stored strictly in your local browser storage, and no personal data
              is transmitted to third-party servers.
            </p>
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              className="w-full py-2.5 rounded-lg bg-[#0B1424] text-white text-xs font-semibold cursor-pointer"
            >
              {t.agents.closeModal}
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

interface FavouritesDrawerProps {
  open: boolean;
  onClose: () => void;
  favourites: Property[];
  lang: Language;
  t: TranslationDictionary;
  onRemoveFavourite: (id: string) => void;
  onClearAll: () => void;
  onViewProperty: (property: Property) => void;
  onBrowse: () => void;
}

export const FavouritesDrawer: React.FC<FavouritesDrawerProps> = ({
  open,
  onClose,
  favourites,
  lang,
  t,
  onRemoveFavourite,
  onClearAll,
  onViewProperty,
  onBrowse,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0B1424]/70">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#0B1424]">
              {t.favouritesDrawer.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.favouritesDrawer.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0B1424] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {favourites.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <Heart className="w-10 h-10 text-[#C9A45C] mb-3" />
              <h3 className="font-display text-lg font-semibold text-[#0B1424]">
                {t.favouritesDrawer.emptyTitle}
              </h3>
              <p className="text-xs text-slate-500 mt-1 mb-5">
                {t.favouritesDrawer.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowse();
                }}
                className="px-5 py-2.5 rounded-lg bg-[#0B1424] text-white text-xs font-semibold cursor-pointer"
              >
                {t.favouritesDrawer.browseBtn}
              </button>
            </div>
          ) : (
            favourites.map((p) => (
              <div
                key={p.id}
                className="flex gap-3 p-3 rounded-xl border border-slate-200 bg-[#F4F5F7]"
              >
                <img
                  src={p.images[0]}
                  alt={lang === 'hi' ? p.titleHi : p.title}
                  className="w-24 h-20 rounded-lg object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#0B1424] truncate">
                      {lang === 'hi' ? p.titleHi : p.title}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {p.city}, {p.state}
                    </p>
                    <p className="text-sm font-semibold text-[#9A742B] tabular-nums mt-0.5">
                      {formatUSD(p.price)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onViewProperty(p);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1424] hover:text-[#9A742B] cursor-pointer"
                    >
                      <span>{t.listings.viewDetails}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveFavourite(p.id)}
                      aria-label="Remove"
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {favourites.length > 0 && (
          <div className="p-4 border-t border-slate-200 flex justify-between items-center">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-slate-500 hover:text-red-600 cursor-pointer"
            >
              {t.favouritesDrawer.clearAll}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#0B1424] text-white text-xs font-semibold cursor-pointer"
            >
              {t.agents.closeModal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  demoUser: { name: string; email: string } | null;
  onLogin: (user: { name: string; email: string }) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  t,
  demoUser,
  onLogin,
  onLogout,
}) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim() || (tab === 'signup' && !name.trim())) {
      setError(t.contact.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.contact.errEmail);
      return;
    }
    onLogin({
      name: tab === 'signup' ? name.trim() : email.split('@')[0],
      email: email.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B1424]/75 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-semibold text-[#0B1424]">
            {t.brand.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500 bg-[#F4F5F7] rounded-lg p-3 border border-slate-200">
          {t.authModal.demoNote}
        </p>

        {demoUser ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#0B1424] text-white flex items-center gap-3">
              <UserCheck className="w-6 h-6 text-[#C9A45C]" />
              <div>
                <p className="text-xs text-slate-400">{t.authModal.welcomeBack}</p>
                <p className="font-semibold">{demoUser.name}</p>
                <p className="text-xs text-slate-300">{demoUser.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-[#0B1424] hover:bg-slate-50 cursor-pointer"
            >
              {t.authModal.signOutBtn}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F5F7] rounded-lg">
              <button
                type="button"
                onClick={() => setTab('signin')}
                className={`py-2 rounded-md text-xs font-semibold cursor-pointer ${
                  tab === 'signin' ? 'bg-white text-[#0B1424] shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.authModal.signInTab}
              </button>
              <button
                type="button"
                onClick={() => setTab('signup')}
                className={`py-2 rounded-md text-xs font-semibold cursor-pointer ${
                  tab === 'signup' ? 'bg-white text-[#0B1424] shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.authModal.signUpTab}
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {tab === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {t.authModal.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {t.authModal.emailLabel}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {t.authModal.passwordLabel}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#0B1424] text-white text-xs font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer"
              >
                {tab === 'signin' ? t.authModal.signInBtn : t.authModal.signUpBtn}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
