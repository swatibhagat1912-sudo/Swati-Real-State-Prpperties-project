import React, { useRef, useState } from 'react';
import { Heart, MapPin, BedDouble, Bath, Maximize2, ArrowUpRight, Building2 } from 'lucide-react';
import { Language, Property } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';

interface PropertyCard3DProps {
  property: Property;
  lang: Language;
  t: TranslationDictionary;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onViewDetails: (property: Property) => void;
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PropertyCard3D: React.FC<PropertyCard3DProps> = ({
  property,
  lang,
  t,
  isFavourite,
  onToggleFavourite,
  onViewDetails,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const title = lang === 'hi' ? property.titleHi : property.title;
  const categoryLabel = lang === 'hi' ? property.categoryLabelHi : property.categoryLabel;
  const statusLabel = property.status === 'For Sale' ? t.listings.forSale : t.listings.forRent;

  return (
    <div className="perspective-1200 h-full">
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
        className="group relative flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden transition-transform duration-200 ease-out hover:border-[#C9A45C]/70 hover:shadow-xl"
      >
        {/* Subtle gold specular sheen on 3D tilt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(201, 164, 92, 0.14), transparent 55%)`,
          }}
        />

        {/* Media Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1424]">
          {!imgError ? (
            <img
              src={property.images[0]}
              alt={title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1424] to-[#171C25] text-white p-6 text-center">
              <Building2 className="w-8 h-8 text-[#C9A45C] mb-2" />
              <span className="font-display text-base">{title}</span>
            </div>
          )}

          {/* Measured Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424]/85 via-[#0B1424]/20 to-transparent" />

          {/* Clean top-right favourite button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavourite(property.id);
            }}
            aria-label={isFavourite ? t.listings.removeFavourite : t.listings.saveFavourite}
            className={`absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
              isFavourite
                ? 'bg-[#C9A45C] border-[#C9A45C] text-[#0B1424]'
                : 'bg-[#0B1424]/80 border-white/20 text-white hover:border-[#C9A45C] hover:text-[#C9A45C]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavourite ? 'fill-current' : ''}`} />
          </button>

          {/* Bottom-left clean price overlay over measured dark scrim */}
          <div className="absolute bottom-3.5 left-4 right-4 z-10 flex items-baseline justify-between gap-2 text-white">
            <span className="text-xl font-semibold tracking-tight tabular-nums">
              {formatUSD(property.price)}
              {property.status === 'For Rent' && (
                <span className="text-xs font-normal text-slate-300 ml-1">
                  {t.listings.perMonth}
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Card Content - Zero-pill clean unboxed metadata */}
        <div className="flex flex-col flex-1 p-5">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span className="font-medium text-[#9A742B]">{statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{categoryLabel}</span>
          </div>

          <h3 className="font-display text-xl font-semibold text-[#0B1424] leading-snug mb-1.5 group-hover:text-[#9A742B] transition-colors">
            {title}
          </h3>

          <p className="flex items-center gap-1.5 text-sm text-slate-600 mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
            <span>
              {property.city}, {property.state}
            </span>
          </p>

          {/* Specs row separated by hairline divider */}
          <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-600 tabular-nums">
            <div className="flex items-center gap-3.5 flex-wrap">
              {property.beds > 0 && (
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    {property.beds} {t.listings.beds}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {property.baths} {t.listings.baths}
                </span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {property.sqft.toLocaleString('en-US')} {t.listings.sqft}
                </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0B1424] text-white text-sm font-medium hover:bg-[#C9A45C] hover:text-[#0B1424] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{t.listings.viewDetails}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </div>
  );
};
