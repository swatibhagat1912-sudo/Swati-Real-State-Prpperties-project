import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Language } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';
import { saveContactInquiry } from '../lib/supabase';

interface ContactSectionProps {
  lang: Language;
  t: TranslationDictionary;
  prefilledContext?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  t,
  prefilledContext,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<'English' | 'हिन्दी'>(
    lang === 'hi' ? 'हिन्दी' : 'English'
  );
  const [interestedIn, setInterestedIn] = useState('Buying');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledContext) {
      setMessage(prefilledContext);
      setSubmitted(false);
    }
  }, [prefilledContext]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError(t.contact.errRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.contact.errEmail);
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setError(t.contact.errPhone);
      return;
    }

    setIsSubmitting(true);
    const result = await saveContactInquiry({
      full_name: fullName,
      email,
      phone,
      preferred_language: preferredLanguage,
      interested_in: interestedIn,
      preferred_location: preferredLocation,
      budget,
      message,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.errorMessage || 'Unable to save inquiry right now.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F4F5F7]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Advisory Summary */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-widest text-[#9A742B]">
              {t.contact.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
              {t.contact.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.contact.subtitle}
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200 text-sm text-[#171C25]">
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>{t.footer.emailPlaceholder}</span>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>{t.footer.phonePlaceholder}</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <span>{t.footer.addressPlaceholder}</span>
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 shadow-sm">
            {submitted ? (
              <div className="py-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1424]">
                      {t.contact.successTitle}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {t.contact.successBody}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#0B1424] text-white text-xs font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.fullName} *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.email} *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.phone} *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.preferredLang}
                    </label>
                    <select
                      value={preferredLanguage}
                      onChange={(e) =>
                        setPreferredLanguage(e.target.value as 'English' | 'हिन्दी')
                      }
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#C9A45C]"
                    >
                      <option value="English">English</option>
                      <option value="हिन्दी">हिन्दी</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.interestedIn}
                    </label>
                    <select
                      value={interestedIn}
                      onChange={(e) => setInterestedIn(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#C9A45C]"
                    >
                      <option value="Buying">{t.contact.optBuying}</option>
                      <option value="Renting">{t.contact.optRenting}</option>
                      <option value="Selling">{t.contact.optSelling}</option>
                      <option value="Commercial Investment">{t.contact.optCommercial}</option>
                      <option value="Luxury Property">{t.contact.optLuxury}</option>
                      <option value="General Inquiry">{t.contact.optGeneral}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.preferredLocation}
                    </label>
                    <input
                      type="text"
                      value={preferredLocation}
                      onChange={(e) => setPreferredLocation(e.target.value)}
                      placeholder="Beverly Hills, Miami, NYC..."
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.budget}
                    </label>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="$2,000,000 - $10,000,000"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.contact.message} *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#0B1424] text-white text-sm font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.detail.savingVisitBtn : t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
