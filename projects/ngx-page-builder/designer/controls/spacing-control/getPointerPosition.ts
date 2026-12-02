export interface IPosition {
  x: number;
  y: number;
}

/**
 * مختصات pointer. از clientX/Y استفاده می‌کنیم (فقط اختلاف دو نقطه مهم است) و به‌جای `instanceof`
 * (که برای eventهای iframe/realm دیگر false می‌شود) وجود `targetTouches` را بررسی می‌کنیم.
 */
export function getPointerPosition(evt: MouseEvent | TouchEvent | PointerEvent): IPosition {
  if ('targetTouches' in evt) {
    const touch = evt.targetTouches[0] || evt.changedTouches[0];
    return touch ? { x: touch.clientX, y: touch.clientY } : { x: 0, y: 0 };
  }
  return { x: evt.clientX, y: evt.clientY };
}
