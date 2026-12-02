import { IPosRaw, IPosUnit, IPosValue, SPACING_SIDES, SpacingSide, SpacingUnit } from './IPosValue';

const NUMBER_WITH_UNIT = /^([+-]?(?:\d+\.?\d*|\.\d+))(px|rem|em|%|vw|vh)?$/i;
const GLOBAL_KEYWORD = /^(?:inherit|initial|unset|revert|revert-layer)$/i;

/**
 * مقدارهای هر ضلع را اعتبارسنجی می‌کند.
 * @param allowNegative margin منفی می‌تواند باشد، padding نه
 * @param allowAuto `auto` فقط برای margin معتبر است (برای padding به 0 تبدیل می‌شود). پیش‌فرض = allowNegative
 */
export function validateSpacing(spacing: IPosValue, allowNegative: boolean, allowAuto = allowNegative): IPosValue {
  const validated: IPosValue = {};

  for (const key of SPACING_SIDES) {
    const value = spacing[key];
    if (value === 'auto') {
      validated[key] = allowAuto ? 'auto' : 0;
    } else if (value === undefined || value === null || value === ('' as any) || !Number.isFinite(+value)) {
      validated[key] = 0;
    } else if (!allowNegative && +value < 0) {
      validated[key] = 0;
    } else {
      validated[key] = Math.round(+value * 100) / 100; // حداکثر 2 رقم اعشار
    }
  }
  return validated;
}

/**
 * رشته را روی فاصله می‌شکند ولی داخل پرانتز (`calc(1px + 2px)` ، `var(--a, 1px 2px)`) و کوتیشن نمی‌شکند.
 * (split(/\s+/) قدیمی `calc(1rem + 2px)` را خراب می‌کرد.)
 */
export function splitCssTokens(text: string): string[] {
  const out: string[] = [];
  let cur = '';
  let depth = 0;
  let quote = '';
  for (const ch of text.trim()) {
    if (quote) {
      cur += ch;
      if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;

    if (/\s/.test(ch) && depth === 0) {
      if (cur) out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur) out.push(cur);
  return out;
}

export interface ParsedSide {
  value: number | 'auto';
  unit: SpacingUnit;
  /** اگر مقدار قابل شکستن نبود، متن اصلی (مثل `var(--gap)`) */
  raw?: string;
}

/** `10px` → {10,'px'} ، `2rem` → {2,'rem'} ، `auto` ، `var(--x)` → raw */
export function parseSpacingToken(token: string, fallbackUnit: SpacingUnit = 'px'): ParsedSide {
  const t = token.trim();
  if (t.toLowerCase() === 'auto') return { value: 'auto', unit: fallbackUnit };

  const m = NUMBER_WITH_UNIT.exec(t);
  if (m) return { value: parseFloat(m[1]), unit: (m[2]?.toLowerCase() as SpacingUnit | undefined) ?? fallbackUnit };

  if (!t || GLOBAL_KEYWORD.test(t)) return { value: 0, unit: fallbackUnit };
  return { value: 0, unit: fallbackUnit, raw: t };
}

export interface ParsedBox {
  values: IPosValue;
  units: IPosUnit;
  raw: IPosRaw;
}

export const emptyUnits = (unit: SpacingUnit = 'px'): IPosUnit => ({ top: unit, right: unit, bottom: unit, left: unit });

/**
 * margin/padding را از shorthand (1 تا 4 مقدار) می‌خواند و سپس longhand ها (`marginTop` ، ...)
 * را رویش اعمال می‌کند؛ چون در style همان شیء، longhand ها معمولاً دیرتر نوشته شده‌اند و غلبه دارند.
 */
export function parseSpacingBox(
  shorthand: string | undefined | null,
  longhands: Partial<Record<SpacingSide, string | undefined | null>> = {},
): ParsedBox {
  const values: IPosValue = { top: 0, right: 0, bottom: 0, left: 0 };
  const units = emptyUnits();
  const raw: IPosRaw = {};

  const set = (side: SpacingSide, token: string) => {
    const p = parseSpacingToken(token, units[side]);
    values[side] = p.value;
    units[side] = p.unit;
    if (p.raw !== undefined) raw[side] = p.raw;
    else delete raw[side];
  };

  const tokens = splitCssTokens((shorthand ?? '').replace(/!important\s*$/i, ''));
  if (tokens.length >= 1 && tokens.length <= 4) {
    const [t, r = t, b = t, l = r] = tokens;
    set('top', t);
    set('right', r);
    set('bottom', b);
    set('left', l);
  }

  for (const side of SPACING_SIDES) {
    const lh = longhands[side];
    if (lh && lh.trim()) set(side, lh.replace(/!important\s*$/i, ''));
  }
  return { values, units, raw };
}

/**
 * سازگاری با API قدیمی: فقط عددها را برمی‌گرداند.
 * @deprecated از parseSpacingBox استفاده کنید تا واحدها (rem/em/%) و مقدارهای var()/calc() هم حفظ شوند.
 */
export function parseSpacingValues(cssValue: string | undefined, defaultValue: IPosValue, _unit?: string): IPosValue {
  if (!cssValue || !cssValue.trim()) return { ...defaultValue };
  return parseSpacingBox(cssValue).values;
}

/** @deprecated از parseSpacingToken استفاده کنید */
export function parseSingleValue(value: string, _unitRegex?: RegExp): number | 'auto' {
  return parseSpacingToken(value).value;
}
