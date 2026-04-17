import { useLanguage } from '../hooks/useLanguage';
import { CATEGORY_LABELS } from '../data/site-info';
import type { Category } from '../types/menu';

const CATEGORIES: Category[] = ['main', 'side', 'dessert', 'drink'];

export function CategoryNav() {
  const { language } = useLanguage();

  const handleClick = (category: Category) => {
    const el = document.getElementById(`section-${category}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex overflow-x-auto no-scrollbar bg-white border-b border-gray-100 px-2 gap-1">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className="flex-shrink-0 px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-gold-600 hover:bg-gold-50 rounded-t transition-colors whitespace-nowrap"
        >
          {CATEGORY_LABELS[cat][language]}
        </button>
      ))}
    </div>
  );
}
