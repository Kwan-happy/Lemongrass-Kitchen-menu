import { useState, useMemo } from 'react';
import { LanguageContext, useLanguageState } from './hooks/useLanguage';
import { menuItems } from './data/menu-i18n';
import { Header } from './components/Header';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { CategoryNav } from './components/CategoryNav';
import { MenuSection } from './components/MenuSection';
import { ItemDetailModal } from './components/ItemDetailModal';
import type { MenuItem, Category } from './types/menu';

const CATEGORIES: Category[] = ['main', 'side', 'dessert', 'drink'];

export default function App() {
  const { language, setLanguage } = useLanguageState();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const itemsByCategory = useMemo(() => {
    return CATEGORIES.reduce<Record<Category, MenuItem[]>>((acc, cat) => {
      acc[cat] = menuItems.filter((item) => item.category === cat);
      return acc;
    }, {} as Record<Category, MenuItem[]>);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="sticky top-0 z-30 shadow-sm">
          <LanguageSwitcher />
          <CategoryNav />
        </div>

        <main className="pb-10">
          {CATEGORIES.map((cat) => (
            <MenuSection
              key={cat}
              category={cat}
              items={itemsByCategory[cat]}
              onOpen={setSelectedItem}
            />
          ))}
        </main>

        <ItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      </div>
    </LanguageContext.Provider>
  );
}
