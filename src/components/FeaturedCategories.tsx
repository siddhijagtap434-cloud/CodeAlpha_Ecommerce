import { ArrowRight } from 'lucide-react';
import { CATEGORIES, type CategoryName } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface FeaturedCategoriesProps {
  onSelectCategory: (category: CategoryName | 'All') => void;
}

export function FeaturedCategories({ onSelectCategory }: FeaturedCategoriesProps) {
  function jumpToFilter(category: CategoryName | 'All') {
    onSelectCategory(category);
    const el = document.getElementById('bestsellers');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section id="categories" className="max-w-7xl w-full mx-auto px-4 md:px-8 flex flex-col gap-8 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
            Curated Departments
          </span>
          <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] tracking-[-0.01em] font-semibold text-on-surface">
            Featured Categories
          </h2>
        </div>
        <button
          type="button"
          onClick={() => jumpToFilter('All')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-on-surface hover:text-secondary transition-colors duration-state-change cursor-pointer self-start sm:self-auto"
        >
          <span>View all collections</span>
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 items-stretch">
        {CATEGORIES.map((category) => (
          <button
            key={category.name}
            type="button"
            onClick={() => jumpToFilter(category.name)}
            className="group text-left bg-surface-container-lowest rounded-2xl p-3 shadow-sm border border-outline-variant hover:-translate-y-1 hover:shadow-md transition-all duration-card-hover ease-card-hover flex flex-col gap-3 h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
          >
            <div className="aspect-square w-full rounded-xl overflow-hidden bg-surface-container-low">
              <SafeImage
                src={category.image}
                alt={category.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover"
              />
            </div>
            <div className="px-1 pb-1 flex flex-col gap-0.5">
              <h3 className="text-base font-semibold text-on-surface leading-6">
                {category.name}
              </h3>
              <p className="text-xs text-on-surface-variant">{category.countLabel}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
