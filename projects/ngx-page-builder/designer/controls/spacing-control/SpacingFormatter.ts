import { IPosRaw, IPosUnit, IPosValue, SPACING_UNITS, SpacingSide, SpacingUnit } from './IPosValue';

export abstract class SpacingFormatter {
  /** واحد پیش‌فرض وقتی واحد ضلع داده نشده (واحد هر ضلع جدا و از طریق `units` می‌آید) */
  private static defaultUnit: SpacingUnit = 'px';

  private static formatSide(
    value: number | 'auto' | undefined | null,
    unit: SpacingUnit | undefined,
    raw: string | undefined,
  ): string {
    if (raw) return raw; // var() ، calc() ، ... دست‌نخورده
    if (value === undefined || value === null) return '0';
    if (value === 'auto') return 'auto';
    const n = Number(value);
    if (!Number.isFinite(n)) return '0';
    // `Number()` مقدار -0 و خطای اعشاری (0.1+0.2) را تمیز می‌کند
    const clean = Number((Math.round(n * 100) / 100).toFixed(2)) || 0;
    return `${clean}${unit ?? this.defaultUnit}`;
  }

  static formatSpacingToCSS(spacing: IPosValue, units?: Partial<IPosUnit>, raw?: IPosRaw): string {
    if (!spacing) return '0';

    const f = (side: SpacingSide) => this.formatSide(spacing[side], units?.[side], raw?.[side]);
    const top = f('top');
    const right = f('right');
    const bottom = f('bottom');
    const left = f('left');

    if (top === right && right === bottom && bottom === left) return top; // margin: 10px
    if (top === bottom && right === left) return `${top} ${right}`; // margin: 10px 20px
    if (right === left) return `${top} ${right} ${bottom}`; // margin: 10px 20px 30px
    return `${top} ${right} ${bottom} ${left}`; // margin: 10px 20px 30px 40px
  }

  /** @deprecated حالت global است؛ به‌جایش `units` را به formatSpacingToCSS بدهید. فقط واحد پیش‌فرض را عوض می‌کند. */
  static setUnit(newUnit: string): void {
    if (newUnit && (SPACING_UNITS as readonly string[]).includes(newUnit)) {
      this.defaultUnit = newUnit as SpacingUnit;
    } else {
      console.warn(`Invalid unit: ${newUnit}. Falling back to 'px'.`);
      this.defaultUnit = 'px';
    }
  }
}
