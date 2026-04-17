import type { MenuItem } from '../types/menu';
import { useLanguage } from '../hooks/useLanguage';
import { TagBadge } from './TagBadge';
import { MARKET_PRICE } from '../data/site-info';

type Props = {
  item: MenuItem;
  onOpen: (item: MenuItem) => void;
};

export function MenuCard({ item, onOpen }: Props) {
  const { language } = useLanguage();

  const renderPrice = () => {
    if (item.price.length === 1 && item.price[0].label === null) {
      const v = item.price[0].value;
      if (v === 'market') return <span className="text-gold-600 font-semibold">{MARKET_PRICE[language]}</span>;
      return <span className="text-gold-600 font-semibold">NT${v}</span>;
    }
    return (
      <div className="flex flex-col gap-0.5">
        {item.price.map((opt, i) => (
          <div key={i} className="flex items-center gap-1 text-sm">
            {opt.label && (
              <span className="text-gray-500">{opt.label[language]}</span>
            )}
            <span className="text-gold-600 font-semibold">
              {opt.value === 'market' ? MARKET_PRICE[language] : `NT$${opt.value}`}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const imgSrc = item.image ? `${import.meta.env.BASE_URL}images/${item.image}` : null;

  return (
    <button
      onClick={() => onOpen(item)}
      className="w-full text-left bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden active:scale-[0.98] transition-transform"
    >
      <div className="flex gap-3 p-3">
        <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-gold-50 flex items-center justify-center">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={item.names[language]}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="text-4xl">{item.emoji}</span>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-base leading-snug mb-1">
              {item.names[language]}
            </h3>
            {item.note[language] && (
              <p className="text-xs text-gray-400 mb-1">{item.note[language]}</p>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="text-sm">{renderPrice()}</div>
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {item.tags.map((tag) => (
                  <TagBadge key={tag} tag={tag} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}
