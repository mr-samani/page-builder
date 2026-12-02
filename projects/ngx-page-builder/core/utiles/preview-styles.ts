import type { IPagebuilderOutput } from '../contracts/IPageBuilderOutput';
import { applyBlockStylesToDocument } from './block-css';
import { siteSettingsToCss } from './rendering';

/**
 * ترتیب لایه‌های CSS — هم در canvas ی طراح (ClassManagerService) و هم در preview / خروجی نهایی یکسان است:
 *   vendor  : Bootstrap و CSS های عمومی
 *   files   : کلاس‌های دستی کاربر (فایل‌های style)
 *   defaults: رزرو
 *   blocks  : استایل خود بلاک‌ها (در preview به‌صورت unlayered می‌آید، پس بر همه‌ی لایه‌ها غلبه دارد)
 */
export const PB_LAYER_ORDER = '@layer vendor, files, defaults, blocks;';

export const PB_STYLE_IDS = {
  /** ترتیب لایه‌ها + @import ی CSS های عمومی؛ همیشه اولین المان head */
  vendor: 'NgxPageBuilderPublicCSS',
  /** @page + تنظیمات سایت (body) */
  page: 'NgxPageBuilderPageStyle',
} as const;

const FILE_ATTR = 'data-pb-file';

type PageStylesInput = Pick<IPagebuilderOutput, 'config' | 'data' | 'styles' | 'cssVariables'>;

export interface PageStylesOptions {
  /** CSS های عمومی (Bootstrap و ...) — در لایه‌ی vendor لود می‌شوند */
  publicCss?: readonly string[];
}

/**
 * تنها نقطه‌ی اعمال استایل صفحه روی یک document (preview داخل iframe، preview مستقل، پنجره‌ی print/export).
 * idempotent است: هر بار صدا زده شود فقط به‌روز می‌کند و چیزی تکراری اضافه نمی‌شود.
 *
 * ترتیب اولویت (کم → زیاد):  vendor < files < استایل صفحه (body) < استایل بلاک‌ها (unlayered، آخر head)
 */
export function applyPageStylesToDocument(doc: Document, output: PageStylesInput, options: PageStylesOptions = {}): void {
  const head = doc.head;
  if (!head || !output) return;

  // ۱. ترتیب لایه‌ها + CSS های عمومی در لایه‌ی vendor.
  //    `@import ... layer(vendor)` به‌جای <link>: لینک معمولی unlayered است و از همه‌ی لایه‌ها (از جمله کلاس‌های کاربر) قوی‌تر می‌شد.
  //    @import باید قبل از هر rule دیگری (به‌جز @layer) باشد، پس این استایل اولین المان head است.
  const vendorCss = [
    PB_LAYER_ORDER,
    ...(options.publicCss ?? []).filter(Boolean).map((u) => `@import url(${JSON.stringify(u)}) layer(vendor);`),
  ].join('\n');
  let vendor = doc.getElementById(PB_STYLE_IDS.vendor);
  if (!vendor) {
    vendor = doc.createElement('style');
    vendor.id = PB_STYLE_IDS.vendor;
    head.insertBefore(vendor, head.firstChild);
  }
  if (vendor.textContent !== vendorCss) vendor.textContent = vendorCss;

  // ۲. تنظیمات صفحه (unlayered، مثل canvas): باید از body ی Bootstrap قوی‌تر باشد
  const orientation = output.config?.orientation?.toLowerCase() ?? 'portrait';
  const pageCss = `@page {
  margin: 0 0 20px 0;
  size: ${output.config?.size ?? 'A4'} ${orientation};
}
${output.config ? siteSettingsToCss(output.config) : ''}`;
  let page = doc.getElementById(PB_STYLE_IDS.page);
  if (!page) {
    page = doc.createElement('style');
    page.id = PB_STYLE_IDS.page;
    head.appendChild(page);
  }
  if (page.textContent !== pageCss) page.textContent = pageCss;

  // ۳. فایل‌های کلاس کاربر در لایه‌ی files (هر فایل یک <style> تا CSS خراب یک فایل بقیه را خراب نکند)
  doc.querySelectorAll(`style[${FILE_ATTR}]`).forEach((el) => el.remove());
  for (const f of output.styles ?? []) {
    if (!f?.data) continue;
    const el = doc.createElement('style');
    el.setAttribute(FILE_ATTR, f.name ?? '');
    el.textContent = `@layer files {\n${f.data}\n}`;
    head.appendChild(el);
  }

  // ۴. استایل بلاک‌ها + متغیرهای CSS — همیشه آخر
  applyBlockStylesToDocument(doc, output.data, output.cssVariables);
}
