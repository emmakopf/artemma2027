// Chinese almanac details for a date: its lunar date and its year, month and day pillars (干支).

const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';
export const ZODIAC = '鼠牛虎兔龙蛇马羊猴鸡狗猪';
const NUMERALS = '一二三四五六七八九十';

// The usual day of each Gregorian month on which its solar month (节) begins, from 小寒 in
// January to 大雪 in December. A term can fall a day either side, which only matters on that day.
const TERM_DAY = [6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7];

export interface Pillar {
  hanzi: string;
  /** 0 Wood, 1 Fire, 2 Earth, 3 Metal, 4 Water */
  element: number;
  /** Index into ZODIAC, from 0 Rat to 11 Pig */
  animal: number;
}

function pillar(stem: number, branch: number): Pillar {
  return { hanzi: STEMS[stem] + BRANCHES[branch], element: Math.floor(stem / 2), animal: branch };
}

// 1 初一, 15 十五, 20 二十, 25 廿五, 30 三十
function lunarDay(day: number): string {
  if (day <= 10) return `初${NUMERALS[day - 1]}`;
  if (day < 20) return `十${NUMERALS[day - 11]}`;
  if (day === 20) return '二十';
  if (day < 30) return `廿${NUMERALS[day - 21]}`;
  return '三十';
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** `isoDate` is YYYY-MM-DD. */
export function almanac(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = Date.UTC(year, month - 1, day);

  const lunar = new Intl.DateTimeFormat('zh-u-ca-chinese', { month: 'long', day: 'numeric', timeZone: 'UTC' });
  const parts = lunar.formatToParts(date);
  const lunarMonth = parts.find((part) => part.type === 'month')!.value;
  const lunarDayNumber = Number(parts.find((part) => part.type === 'day')!.value);

  // The pillar year begins at 立春 (early February); 1984 was 甲子, the start of a 60-year cycle.
  const termStarted = day >= TERM_DAY[month - 1];
  const pillarYear = month === 1 || (month === 2 && !termStarted) ? year - 1 : year;
  const yearIndex = mod(pillarYear - 1984, 60);

  // Solar months run 寅 (from 立春) to 丑; the 寅 month's stem follows from the year's stem.
  const monthBranch = mod(termStarted ? month : month - 1, 12);
  const monthStem = mod(((yearIndex % 10) % 5) * 2 + 2 + mod(monthBranch - 2, 12), 10);

  // 2000-01-01 was 戊午, day 54 of the 60-day cycle.
  const dayIndex = mod(Math.round((date - Date.UTC(2000, 0, 1)) / 86_400_000) + 54, 60);

  return {
    lunar: `${lunarMonth}${lunarDay(lunarDayNumber)}`,
    year: pillar(yearIndex % 10, yearIndex % 12),
    month: pillar(monthStem, monthBranch),
    day: pillar(dayIndex % 10, dayIndex % 12),
    /** The animal the day clashes with: the opposite branch, six places on. */
    clash: (dayIndex + 6) % 12,
  };
}
