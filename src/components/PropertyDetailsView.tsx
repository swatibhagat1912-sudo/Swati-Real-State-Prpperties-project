import React, { useState } from 'react';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize2,
  Phone,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { Language, Property } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';
import { demoAgents, demoProperties } from '../data/properties';
import { ArchitecturalVilla3D } from './ArchitecturalVilla3D';
import { MortgageCalculator } from './MortgageCalculator';
import { PropertyCard3D, formatUSD } from './PropertyCard3D';
import { saveAppointmentBooking } from '../lib/supabase';

interface PropertyDetailsViewProps {
  property: Property;
  lang: Language;
  t: TranslationDictionary;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onBack: () => void;
  onSelectProperty: (property: Property) => void;
  onContactAgent: (agentName: string, propertyTitle: string) => void;
}

export const PropertyDetailsView: React.FC<PropertyDetailsViewProps> = ({
  property,
  lang,
  t,
  isFavourite,
  onToggleFavourite,
  onBack,
  onSelectProperty,
  onContactAgent,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('2026-12-15');
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [visitNotes, setVisitNotes] = useState('');
  const [visitError, setVisitError] = useState('');
  const [visitSaving, setVisitSaving] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  const title = lang === 'hi' ? property.titleHi : property.title;
  const desc = lang === 'hi' ? property.descriptionHi : property.description;
  const amenities = lang === 'hi' ? property.amenitiesHi : property.amenities;
  const style = lang === 'hi' ? property.architecturalStyleHi : property.architecturalStyle;
  const statusLabel = property.status === 'For Sale' ? t.listings.forSale : t.listings.forRent;
  const categoryLabel = lang === 'hi' ? property.categoryLabelHi : property.categoryLabel;

  const assignedAgent =
    demoAgents.find((a) => a.id === property.agentId) || demoAgents[0];

  const similarProperties = demoProperties
    .filter((p) => p.id !== property.id)
    .slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard API may be restricted in sandboxed frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const handleScheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVisitError('');

    if (!visitorName.trim() || !visitorEmail.trim() || !visitorPhone.trim() || !visitDate) {
      setVisitError(t.contact.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail.trim())) {
      setVisitError(t.contact.errEmail);
      return;
    }
    if (visitorPhone.replace(/\D/g, '').length < 7) {
      setVisitError(t.contact.errPhone);
      return;
    }

    setVisitSaving(true);
    const result = await saveAppointmentBooking({
      property_id: property.id,
      property_title: title,
      property_address: property.address,
      agent_name: assignedAgent.name,
      visitor_name: visitorName,
      visitor_email: visitorEmail,
      visitor_phone: visitorPhone,
      preferred_date: visitDate,
      preferred_time: visitTime,
      notes: visitNotes,
      preferred_language: lang,
    });
    setVisitSaving(false);

    if (!result.ok) {
      setVisitError(result.errorMessage || 'Unable to save booking right now.');
      return;
    }

    setVisitSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="bg-[#0B1424] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-[#C9A45C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.detail.backToListings}</span>
          </button>

          <p className="text-xs text-[#C9A45C]">{t.detail.demoListingNotice}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
        {/* Title & Actions Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#9A742B] mb-2">
              <span>{statusLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1424] text-balance">
              {title}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm md:text-base text-slate-600">
              <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0" />
              <span>{property.address}</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="lg:text-right">
              <span className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] tabular-nums">
                {formatUSD(property.price)}
              </span>
              {property.status === 'For Rent' && (
                <span className="text-sm text-slate-500 ml-1">{t.listings.perMonth}</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavourite(property.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                  isFavourite
                    ? 'bg-[#C9A45C] border-[#C9A45C] text-[#0B1424]'
                    : 'border-slate-300 text-[#0B1424] hover:border-[#C9A45C]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavourite ? 'fill-current' : ''}`} />
                <span>{t.nav.favourites}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs font-medium text-[#0B1424] hover:border-[#C9A45C] cursor-pointer transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>{t.detail.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>{t.detail.shareBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Large Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
          <div className="lg:col-span-9 relative aspect-[16/9] rounded-xl overflow-hidden bg-[#0B1424]">
            <img
              src={property.images[activeImageIdx] || property.images[0]}
              alt={`${title} - View ${activeImageIdx + 1}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {property.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIdx(
                      (i) => (i - 1 + property.images.length) % property.images.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0B1424]/80 text-white border border-white/20 flex items-center justify-center hover:border-[#C9A45C] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIdx((i) => (i + 1) % property.images.length)
                  }
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0B1424]/80 text-white border border-white/20 flex items-center justify-center hover:border-[#C9A45C] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3">
            {property.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`relative aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImageIdx === idx
                    ? 'border-[#C9A45C] ring-2 ring-[#C9A45C]/30'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${title} thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Overview + Sticky Action Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-8 space-y-10">
            {/* Key Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#F4F5F7] border border-slate-200 tabular-nums">
              <div>
                <p className="text-xs text-slate-500 mb-1">{t.hero.bedsLabel}</p>
                <p className="text-lg font-semibold text-[#0B1424] inline-flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-[#C9A45C]" />
                  <span>{property.beds > 0 ? property.beds : 'Commercial'}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">{t.hero.bathsLabel}</p>
                <p className="text-lg font-semibold text-[#0B1424] inline-flex items-center gap-2">
                  <Bath className="w-4 h-4 text-[#C9A45C]" />
                  <span>{property.baths}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">{t.listings.sqft}</p>
                <p className="text-lg font-semibold text-[#0B1424] inline-flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 text-[#C9A45C]" />
                  <span>{property.sqft.toLocaleString('en-US')}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">{t.detail.garage}</p>
                <p className="text-lg font-semibold text-[#0B1424] inline-flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#C9A45C]" />
                  <span>{property.garage}</span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0B1424] mb-3">
                {t.detail.overviewTitle}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed max-w-3xl">{desc}</p>
            </div>

            {/* Detailed Specifications */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0B1424] mb-4">
                {t.detail.specsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">{t.detail.yearBuilt}</span>
                  <span className="font-semibold text-[#0B1424] tabular-nums">
                    {property.yearBuilt}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">{t.detail.lotSize}</span>
                  <span className="font-semibold text-[#0B1424] tabular-nums">
                    {property.lotSize}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">{t.detail.architecture}</span>
                  <span className="font-semibold text-[#0B1424]">{style}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">{t.filters.propertyType}</span>
                  <span className="font-semibold text-[#0B1424]">{categoryLabel}</span>
                </div>
              </div>
            </div>

            {/* Features & Amenities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B1424] mb-3">
                  {t.detail.featuresTitle}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {property.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0" />
                      <span>{t.filters.featureNames[feat]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B1424] mb-3">
                  {t.detail.amenitiesTitle}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {amenities.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3D Virtual Architectural Tour Section */}
            <div className="pt-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B1424] mb-1.5">
                {t.detail.tourTitle}
              </h2>
              <p className="text-sm text-slate-600 mb-4">{t.detail.tourSubtitle}</p>
              <ArchitecturalVilla3D t={t} compact propertyTitle={title} />
            </div>

            {/* Location Map Placeholder */}
            <div className="pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="font-display text-2xl font-semibold text-[#0B1424]">
                  {t.detail.mapTitle}
                </h2>
                <span className="text-xs text-slate-500">{t.detail.mapPlaceholderNote}</span>
              </div>
              <div className="relative h-72 rounded-xl overflow-hidden border border-slate-200 bg-[#0E182B] text-white p-6 flex flex-col justify-between">
                {/* Architectural Vector Map Grid */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-25"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="mapgrid" width="48" height="48" patternUnits="userSpaceOnUse">
                      <path
                        d="M 48 0 L 0 0 0 48"
                        fill="none"
                        stroke="#C9A45C"
                        strokeWidth="0.6"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#mapgrid)" />
                  <path
                    d="M0 180 Q 220 110 460 175 T 960 120"
                    fill="none"
                    stroke="#6488B8"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M120 0 L 210 290 M 510 0 L 440 290 M 720 0 L 820 290"
                    fill="none"
                    stroke="#334E73"
                    strokeWidth="1.5"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] bg-[#0B1424]/90 border border-white/15 px-3 py-1.5 rounded-lg">
                    <Compass className="w-3.5 h-3.5" />
                    <span className="tabular-nums">
                      {property.coordinates.lat.toFixed(4)}° N,{' '}
                      {Math.abs(property.coordinates.lng).toFixed(4)}° W
                    </span>
                  </span>
                  <span className="text-xs text-slate-300 bg-[#0B1424]/90 border border-white/15 px-3 py-1.5 rounded-lg">
                    {property.city}, {property.state} {property.zip}
                  </span>
                </div>

                {/* Center Map Pin */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <div className="w-11 h-11 rounded-full bg-[#C9A45C] text-[#0B1424] flex items-center justify-center shadow-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="mt-2 bg-[#0B1424]/95 border border-white/15 px-3.5 py-1.5 rounded-lg text-xs font-medium">
                    {property.address}
                  </div>
                </div>

                <div className="relative z-10 text-[11px] text-slate-400">
                  {t.detail.mapAddressLabel}: {property.city}, {property.state}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Agent & Scheduling Card */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-24 bg-[#0B1424] text-white rounded-xl p-6 border border-white/10 space-y-5">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center font-display text-lg font-semibold text-[#0B1424] shrink-0"
                  style={{ backgroundColor: assignedAgent.accentColor }}
                >
                  {assignedAgent.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{assignedAgent.name}</h3>
                  <p className="text-xs text-[#C9A45C]">
                    {lang === 'hi' ? assignedAgent.titleHi : assignedAgent.titleEn}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'hi' ? assignedAgent.bioHi : assignedAgent.bioEn}
              </p>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setVisitSubmitted(false);
                    setVisitError('');
                    setVisitOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#C9A45C] text-[#0B1424] text-sm font-semibold hover:bg-[#D9B977] transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.detail.scheduleVisitBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onContactAgent(assignedAgent.name, title)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-white/20 text-white text-sm font-medium hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.detail.contactAgentBtn}</span>
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Embedded Mortgage Calculator pre-filled with property price */}
        <div className="mb-16">
          <MortgageCalculator
            t={t}
            initialPrice={property.status === 'For Sale' ? property.price : 2500000}
            compact
          />
        </div>

        {/* Similar Properties */}
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#0B1424] mb-6">
            {t.detail.similarTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProperties.map((sim) => (
              <PropertyCard3D
                key={sim.id}
                property={sim}
                lang={lang}
                t={t}
                isFavourite={false}
                onToggleFavourite={onToggleFavourite}
                onViewDetails={onSelectProperty}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Schedule Visit Modal */}
      {visitOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1424]/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-2xl">
            <h3 className="font-display text-2xl font-semibold text-[#0B1424] mb-1">
              {t.detail.visitModalTitle}
            </h3>
            <p className="text-xs text-slate-500 mb-5">{t.detail.visitModalSubtitle}</p>

            {visitSubmitted ? (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{t.detail.visitSuccess}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setVisitOpen(false)}
                  className="w-full py-2.5 rounded-lg bg-[#0B1424] text-white text-sm font-medium cursor-pointer"
                >
                  {t.agents.closeModal}
                </button>
              </div>
            ) : (
              <form onSubmit={handleScheduleSubmit} noValidate className="space-y-3.5">
                {visitError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                  >
                    {visitError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {t.detail.visitorName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.detail.visitorEmail} *
                    </label>
                    <input
                      type="email"
                      required
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.detail.visitorPhone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.detail.preferredDate} *
                    </label>
                    <input
                      type="date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      {t.detail.preferredTime}
                    </label>
                    <select
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm bg-white"
                    >
                      <option>10:00 AM</option>
                      <option>11:00 AM</option>
                      <option>2:00 PM</option>
                      <option>4:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {t.detail.visitNotes}
                  </label>
                  <textarea
                    rows={2}
                    value={visitNotes}
                    onChange={(e) => setVisitNotes(e.target.value)}
                    className="w-full p-3 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={visitSaving}
                    onClick={() => setVisitOpen(false)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 cursor-pointer disabled:opacity-50"
                  >
                    {t.agents.closeModal}
                  </button>
                  <button
                    type="submit"
                    disabled={visitSaving}
                    className="px-5 py-2 rounded-lg bg-[#C9A45C] text-[#0B1424] text-xs font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {visitSaving ? t.detail.savingVisitBtn : t.detail.confirmVisitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
