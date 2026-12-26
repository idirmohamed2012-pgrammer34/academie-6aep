import type { LevelInfo } from './types';

export function getLevelInfo(xp: number): LevelInfo {
  const level = Math.floor(xp / 100) + 1;
  const inLevel = xp % 100;
  let rank = 'Apprenti Savant';
  if (level >= 15) rank = 'Légende des Olympiades';
  else if (level >= 10) rank = 'Champion National';
  else if (level >= 7) rank = 'Génie des Maths';
  else if (level >= 4) rank = 'Explorateur Logique';
  else if (level >= 2) rank = 'Petit Curieux';
  return { level, inLevel, rank };
}

export function rankLabel(locale: string, rank: string): string {
  if (locale !== 'ar' && locale !== 'en') return rank;
  const map: Record<string, Record<string, string>> = {
    en: {
      'Apprenti Savant': 'Apprentice Scholar',
      'Petit Curieux': 'Curious Mind',
      'Explorateur Logique': 'Logic Explorer',
      'Génie des Maths': 'Math Genius',
      'Champion National': 'National Champion',
      'Légende des Olympiades': 'Olympiad Legend',
    },
    ar: {
      'Apprenti Savant': 'عالم مبتدئ',
      'Petit Curieux': 'فضولي صغير',
      'Explorateur Logique': 'مستكشف المنطق',
      'Génie des Maths': 'عبقري الرياضيات',
      'Champion National': 'بطل وطني',
      'Légende des Olympiades': 'أسطورة الأولمبياد',
    },
  };
  return map[locale]?.[rank] ?? rank;
}
