import type { MenuItem, Category } from '../types/menu';
import { useLanguage } from '../hooks/useLanguage';
import { CATEGORY_LABELS } from '../data/site-info';
import { MenuCard } from './MenuCard';

type Props = {
  category: Category;
  items: MenuItem[];
  onOpen: (item: MenuItem) => void;
};

export function MenuSection({ category, items, onOpen }: Props) {
  const { language } = useLanguage();

  return (
    <section id={`section-${category}`} className="px-4 pt-6 pb-2 scroll-mt-24">
      <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span className="w-1 h-5 bg-gold-500 rounded-full inline-block" />
        {CATEGORY_LABELS[category][language]}
      </h2>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
