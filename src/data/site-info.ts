import type { I18nString } from '../types/menu';

export const STORE_NAME = {
  zh: '香茅廚房',
  en: 'Lemongrass Kitchen',
  ja: 'レモングラスキッチン',
  ko: '레몬그라스 키친',
} satisfies I18nString;

export const DINING_TIME: I18nString = {
  zh: '用餐時間限 90 分鐘',
  en: 'Dining time limit: 90 minutes',
  ja: '食事時間は90分間限定',
  ko: '식사 시간 90분 제한',
};

export const MIN_SPEND: I18nString = {
  zh: '每人最低消費 NT$300',
  en: 'Minimum spend NT$300 per person',
  ja: 'お一人様最低注文額 NT$300',
  ko: '1인 최소 주문금액 NT$300',
};

export const CATEGORY_LABELS: Record<string, I18nString> = {
  main:    { zh: '主餐類', en: 'Mains',    ja: 'メインディッシュ', ko: '메인요리'  },
  side:    { zh: '單點類', en: 'Sides',    ja: 'サイドメニュー',   ko: '사이드메뉴' },
  dessert: { zh: '甜點類', en: 'Desserts', ja: 'デザート',         ko: '디저트'    },
  drink:   { zh: '飲料類', en: 'Drinks',   ja: 'ドリンク',         ko: '음료'      },
};

export const MARKET_PRICE: I18nString = {
  zh: '時價',
  en: 'Market Price',
  ja: '時価',
  ko: '시가',
};

export const LANG_LABELS: Record<string, string> = {
  zh: '繁中',
  en: 'EN',
  ja: '日本語',
  ko: '한국어',
};
