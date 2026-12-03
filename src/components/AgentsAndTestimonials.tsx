import React, { useState } from 'react';
import { Phone, Mail, MapPin, Star, X, Award } from 'lucide-react';
import { demoAgents, sampleTestimonials } from '../data/properties';
import { Agent, Language } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';

interface AgentsAndTestimonialsProps {
  lang: Language;
  t: TranslationDictionary;
  onContactAgent: (agentName: string) => void;
}

export const AgentsAndTestimonials: React.FC<AgentsAndTestimonialsProps> = ({
  lang,
  t,
  onContactAgent,
}) => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  return (
    <>
      {/* About Us Section */}
      <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B]">
                {t.about.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
                {t.about.title}
              </h2>
              <p className="text-base font-medium text-[#171C25] leading-relaxed">
                {t.about.lead}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">{t.about.body1}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{t.about.body2}</p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { title: t.about.pillar1Title, desc: t.about.pillar1Desc },
                { title: t.about.pillar2Title, desc: t.about.pillar2Desc },
                { title: t.about.pillar3Title, desc: t.about.pillar3Desc },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-6 rounded-xl bg-[#F4F5F7] border border-slate-200 flex flex-col justify-between"
                >
                  <h3 className="font-display text-xl font-semibold text-[#0B1424] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real Estate Agents Section */}
      <section id="agents" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] mb-2">
                {t.agents.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
                {t.agents.title}
              </h2>
              <p className="mt-2 text-base text-slate-600">{t.agents.subtitle}</p>
            </div>
            <p className="text-xs text-slate-500">{t.agents.demoDisclaimer}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoAgents.map((agent) => (
              <article
                key={agent.id}
                className="bg-[#F4F5F7] border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-[#C9A45C] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center font-display text-xl font-semibold text-white shrink-0"
                      style={{ backgroundColor: agent.accentColor }}
                    >
                      {agent.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0B1424]">
                        {agent.name}
                      </h3>
                      <p className="text-xs font-medium text-[#9A742B] mt-0.5">
                        {lang === 'hi' ? agent.titleHi : agent.titleEn}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {lang === 'hi' ? agent.bioHi : agent.bioEn}
                  </p>

                  <div className="space-y-2 text-xs text-slate-600 border-t border-slate-200 pt-4">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span>{lang === 'hi' ? agent.areasHi : agent.areasEn}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Award className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span>
                        {agent.experienceYears} {t.agents.yearsExp} · {agent.volumeClosed}{' '}
                        {t.agents.closedVolume}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span className="tabular-nums">{agent.phone}</span>
                    </p>
                    <p className="flex items-center gap-2 truncate">
                      <Mail className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span className="truncate">{agent.email}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedAgent(agent)}
                    className="py-2.5 px-3 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0B1424] hover:border-[#C9A45C] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.agents.viewProfile}
                  </button>
                  <button
                    type="button"
                    onClick={() => onContactAgent(agent.name)}
                    className="py-2.5 px-3 rounded-lg bg-[#0B1424] text-white text-xs font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.agents.contactAgent}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Testimonials Section */}
      <section className="py-16 lg:py-24 bg-[#0B1424] text-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#C9A45C] mb-2">
                {t.testimonials.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white text-balance">
                {t.testimonials.title}
              </h2>
              <p className="mt-2 text-base text-slate-300">{t.testimonials.subtitle}</p>
            </div>
            <p className="text-xs text-slate-400">{t.testimonials.sampleNotice}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className="bg-white/[0.04] border border-white/10 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C9A45C] mb-4">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed mb-6">
                    “{lang === 'hi' ? item.reviewHi : item.reviewEn}”
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                  <div className="w-11 h-11 rounded-full bg-[#C9A45C] text-[#0B1424] flex items-center justify-center font-display font-semibold text-sm shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {lang === 'hi' ? item.roleHi : item.roleEn} · {item.location}
                    </p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Profile Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 bg-[#0B1424]/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center font-display text-lg font-semibold text-white"
                  style={{ backgroundColor: selectedAgent.accentColor }}
                >
                  {selectedAgent.initials}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1424]">
                    {selectedAgent.name}
                  </h3>
                  <p className="text-xs text-[#9A742B] font-medium">
                    {lang === 'hi' ? selectedAgent.titleHi : selectedAgent.titleEn}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                aria-label={t.agents.closeModal}
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0B1424] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'hi' ? selectedAgent.bioHi : selectedAgent.bioEn}
            </p>

            <div className="bg-[#F4F5F7] rounded-lg p-4 space-y-2 text-xs text-slate-700">
              <p>
                <strong>{t.agents.areasServed}:</strong>{' '}
                {lang === 'hi' ? selectedAgent.areasHi : selectedAgent.areasEn}
              </p>
              <p>
                <strong>{t.agents.languagesLabel}:</strong> {selectedAgent.languages}
              </p>
              <p>
                <strong>Phone:</strong> {selectedAgent.phone}
              </p>
              <p>
                <strong>Email:</strong> {selectedAgent.email}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium cursor-pointer"
              >
                {t.agents.closeModal}
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = selectedAgent.name;
                  setSelectedAgent(null);
                  onContactAgent(name);
                }}
                className="px-5 py-2 rounded-lg bg-[#0B1424] text-white text-xs font-semibold hover:bg-[#C9A45C] hover:text-[#0B1424] cursor-pointer"
              >
                {t.agents.contactAgent}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
