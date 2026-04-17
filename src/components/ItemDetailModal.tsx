import { useEffect, useRef, useState } from 'react';
import type { MenuItem } from '../types/menu';
import { useLanguage } from '../hooks/useLanguage';
import { TagBadge } from './TagBadge';
import { MARKET_PRICE } from '../data/site-info';

type Props = {
  item: MenuItem | null;
  onClose: () => void;
};

export function ItemDetailModal({ item, onClose }: Props) {
  const { language } = useLanguage();
  const [scale, setScale] = useState(1);
  const lastDist = useRef<number | null>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [item]);

  useEffect(() => {
    setScale(1);
  }, [item]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      lastDist.current = Math.hypot(
        e.touches[1].clientX - e.touches[0].clientX,
        e.touches[1].clientY - e.touches[0].clientY,
      );
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && lastDist.current !== null) {
      e.preventDefault();
      const dist = Math.hypot(
        e.touches[1].clientX - e.touches[0].clientX,
        e.touches[1].clientY - e.touches[0].clientY,
      );
      const ratio = dist / lastDist.current;
      setScale((s) => Math.min(4, Math.max(1, s * ratio)));
      lastDist.current = dist;
    }
  };

  const handleTouchEnd = () => {
    lastDist.current = null;
  };

  if (!item) return null;

  const imgSrc = item.image ? `${import.meta.env.BASE_URL}images/${item.image}` : null;

  const renderPrice = () => {
    if (item.price.length === 1 && item.price[0].label === null) {
      const v = item.price[0].value;
      if (v === 'market') return <span>{MARKET_PRICE[language]}</span>;
      return <span>NT${v}</span>;
    }
    return (
      <div className="flex flex-col gap-1">
        {item.price.map((opt, i) => (
          <div key={i} className="flex gap-2 items-center">
            {opt.label && <span className="text-gray-500">{opt.label[language]}</span>}
            <span className="font-semibold">
              {opt.value === 'market' ? MARKET_PRICE[language] : `NT$${opt.value}`}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/70"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-t-2xl mt-auto max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-black/40 text-white rounded-full text-lg leading-none"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Image area */}
        <div
          ref={imgRef}
          className="w-full aspect-square bg-gold-50 flex items-center justify-center overflow-hidden cursor-grab touch-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={item.names[language]}
              className="w-full h-full object-cover transition-transform duration-75"
              style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
              draggable={false}
            />
          ) : (
            <span className="text-8xl select-none">{item.emoji}</span>
          )}
        </div>

        {/* Content area */}
        <div className="overflow-y-auto flex-1 px-5 py-4">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {item.names[language]}
          </h2>

          <div className="text-gold-600 font-semibold text-base mb-3">
            {renderPrice()}
          </div>

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {item.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          )}

          {item.desc[language] && (
            <p className="text-gray-600 text-sm mb-2">{item.desc[language]}</p>
          )}

          {item.note[language] && (
            <p className="text-xs text-gray-400 border-t border-gray-100 pt-2 mt-2">
              {item.note[language]}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
