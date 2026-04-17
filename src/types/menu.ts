export type Language = 'zh' | 'en' | 'ja' | 'ko';

export type I18nString = {
  zh: string;
  en: string;
  ja: string;
  ko: string;
};

export type PriceOption = {
  label: I18nString | null;
  value: number | 'market';
};

export type Category = 'main' | 'side' | 'dessert' | 'drink';

export type MenuItem = {
  id: string;
  category: Category;
  names: I18nString;
  price: PriceOption[];
  image: string | null;
  emoji: string;
  tags: string[];
  desc: I18nString;
  note: I18nString;
};

export type TagDefinition = {
  icon: string;
  labels: I18nString;
};
