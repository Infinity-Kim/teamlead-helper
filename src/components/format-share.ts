/**
 * Доля в процентах для плашек здоровья: «8%», а меньше 1% - с десятой, «0,3%».
 * Иначе ненулевая доля округлялась бы до «0%» и выглядела как «ничего не было».
 */
export function formatShare(share: number): string {
  const pct = Math.abs(share) * 100;
  if (pct > 0 && pct < 0.95) return `${Math.max(0.1, pct).toFixed(1).replace('.', ',')}%`;
  return `${Math.round(pct)}%`;
}
