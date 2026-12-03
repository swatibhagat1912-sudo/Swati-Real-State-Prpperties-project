import React from 'react';
import { ArrowRight } from 'lucide-react';
import { propertyCategories } from '../data/properties';
import { Language, PropertyCategoryId } from '../types/property';
import { TranslationDictionary } from '../i18n/translations';

interface PropertyCategoriesSectionProps {
  lang: Language;
  t: TranslationDictionary;
  onSelectCategory: (categoryId: PropertyCategoryId) => void;
}

export const PropertyCategoriesSection: React.FC<PropertyCategoriesSectionProps> = ({
  lang,
  t,
  onSelectCategory,
}) => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest text-[#9A742B] mb-2">
            {t.categories.kicker}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1424] text-balance">
            {t.categories.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.categories.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {propertyCategories.map((cat) => {
            const name = lang === 'hi' ? cat.nameHi : cat.nameEn;
            const desc = lang === 'hi' ? cat.descriptionHi : cat.descriptionEn;
            return (
              <div key={cat.id} className="perspective-1200">
                <div
                  onClick={() => onSelectCategory(cat.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCategory(cat.id);
                    }
                  }}
                  className="group h-full flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#C9A45C] cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0B1424]">
                    <img
                      src={cat.image}
                      alt={name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424]/85 via-[#0B1424]/25 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <p className="text-[11px] text-[#C9A45C] font-medium tabular-nums">
                        {cat.count} {t.categories.listingsLabel}
                      </p>
                      <h3 className="font-display text-lg font-semibold leading-snug">
                        {name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1424] group-hover:text-[#9A742B] transition-colors">
                      <span>{t.categories.exploreBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
