export type SpacingSide = 'top' | 'right' | 'bottom' | 'left';
export const SPACING_SIDES: readonly SpacingSide[] = ['top', 'right', 'bottom', 'left'];

export type SpacingUnit = 'px' | 'rem' | 'em' | '%' | 'vw' | 'vh';
export const SPACING_UNITS: readonly SpacingUnit[] = ['px', 'rem', 'em', '%', 'vw', 'vh'];

/** مقدار عددی هر ضلع (واحد هر ضلع جداگانه در IPosUnit نگه‌داری می‌شود) */
export interface IPosValue {
  top?: number | 'auto';
  right?: number | 'auto';
  bottom?: number | 'auto';
  left?: number | 'auto';
}

/** واحد هر ضلع */
export type IPosUnit = Record<SpacingSide, SpacingUnit>;

/**
 * مقادیری که ادیتور نمی‌تواند به عدد+واحد بشکند (مثل `var(--gap)` ، `calc(1rem + 2px)` ، `5vmin`).
 * همان‌طور که هستند نگه داشته و در خروجی دست‌نخورده نوشته می‌شوند.
 */
export type IPosRaw = Partial<Record<SpacingSide, string>>;
