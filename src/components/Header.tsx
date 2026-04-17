import { useLanguage } from '../hooks/useLanguage';
import { STORE_NAME, DINING_TIME, MIN_SPEND } from '../data/site-info';

export function Header() {
  const { language } = useLanguage();

  return (
    <header className="w-full">
      <div className="relative w-full aspect-[16/7] bg-gold-200 overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/menu.jpeg`}
          alt={STORE_NAME[language]}
          className="w-full h-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
          <p className="text-white text-xs font-medium uppercase tracking-widest opacity-80">
            Lemongrass Kitchen
          </p>
          <h1 className="text-white text-2xl font-bold leading-tight">
            香茅廚房
          </h1>
        </div>
      </div>

      <div className="bg-gold-500 text-white px-4 py-2 flex flex-col gap-0.5">
        <p className="text-sm font-medium">⏱ {DINING_TIME[language]}</p>
        <p className="text-sm font-medium">💰 {MIN_SPEND[language]}</p>
      </div>
    </header>
  );
}
