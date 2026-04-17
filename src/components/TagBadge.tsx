import { TAGS } from '../data/tags';
import { useLanguage } from '../hooks/useLanguage';

type Props = {
  tag: string;
};

export function TagBadge({ tag }: Props) {
  const { language } = useLanguage();
  const def = TAGS[tag];
  if (!def) return null;

  return (
    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-xs font-medium bg-gold-100 text-gold-700 whitespace-nowrap">
      <span>{def.icon}</span>
      <span>{def.labels[language]}</span>
    </span>
  );
}
