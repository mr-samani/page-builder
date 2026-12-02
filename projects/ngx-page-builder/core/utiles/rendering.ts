import type { PageBuilderConfig } from '../models/PageBuilderDto';

/**
 * ✅ منتظر می‌مونه تا همه فونت‌ها (حتی فونت‌های custom webfont) در صفحه لود بشن.
 * در مرورگرهایی که document.fonts پشتیبانی نمی‌شه، فوراً resolve می‌کنه.
 */
export function waitForFontsToLoad(timeout = 5000, doc?: Document): Promise<void> {
  return new Promise((resolve, reject) => {
    const targetDoc = doc ?? (typeof document === 'undefined' ? undefined : document);
    // on the server (Angular SSR) there is no global document / fonts API: nothing to wait for
    if (!targetDoc || !('fonts' in targetDoc)) {
      resolve();
      return;
    }

    let done = false;
    const finish = (success: boolean) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      success ? resolve() : reject(new Error('Font loading timed out'));
    };

    // Timeout سخت برای جلوگیری از گیر کردن
    const timer = setTimeout(() => finish(false), timeout);

    try {
      // اگر فونت‌ها از قبل آماده باشن
      if ((targetDoc as any).fonts.status === 'loaded') {
        finish(true);
        return;
      }

      // در غیر این صورت منتظر promise رسمی می‌مونیم
      (targetDoc as any).fonts.ready.then(() => finish(true)).catch(() => finish(false));
    } catch (err) {
      console.error('Error while waiting for fonts:', err);
      finish(true); // ادامه بده حتی اگر خطایی باشه
    }
  });
}

/**
 * ✅ صبر می‌کنه تا مرورگر تمام layout / paint ها رو انجام بده.
 * یعنی بعد از دو فریم متوالی در requestAnimationFrame.
 */
export function waitForRenderComplete(): Promise<void> {
  if (typeof requestAnimationFrame === 'undefined') return Promise.resolve() as never; // server: there are no frames
  return new Promise((resolve) => {
    // مرورگر باید حداقل دو فریم بکشه تا DOM واقعاً render شه
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // در برخی مرورگرها (مخصوصاً Safari)، paint ممکنه با delay بیاد
        // برای اطمینان بیشتر از setTimeout کوتاه استفاده می‌کنیم
        setTimeout(() => {
          resolve();
        }, 0);
      });
    });
  });
}

export interface SiteSettingsCssOptions {
  /**
   * فقط برای canvas ی طراح: html همان viewport ی iframe می‌شود و scrollbar بومی مخفی می‌شود
   * (چون scrollbar بیرونی جایش را می‌گیرد). در preview / صفحه‌ی نهایی نباید فعال باشد.
   */
  canvas?: boolean;
}

/** فقط declaration هایی که مقدار دارند نوشته می‌شوند؛ تا `font-family: undefined` و مشابه آن پیش نیاید */
function decl(prop: string, value: string | undefined | null): string {
  return value ? `${prop}: ${value};\n      ` : '';
}

export function siteSettingsToCss(config: PageBuilderConfig, options: SiteSettingsCssOptions = {}): string {
  const s = config;

  const canvasRules = options.canvas
    ? `html {
      height: 100%;
      overflow-y: auto;
      scrollbar-width: none;
      overscroll-behavior: contain;
    }
    html::-webkit-scrollbar { display: none; }
    `
    : '';

  // body یک بلاک معمولی است (مثل خروجی نهایی)؛ فقط ناحیه‌ی drop در طراح حداقل یک صفحه ارتفاع دارد (base-content.scss).
  return `${canvasRules}body {
      ${decl('--pb-font-family', s.fontFamily)}${decl('--pb-base-font-size', s.baseFontSize ?? '16px')}${decl('--pb-color-text', s.color)}${decl('--pb-color-background', s.backgroundColor)}${decl('color-scheme', s.colorScheme)}${decl('direction', s.direction)}${s.fontFamily ? 'font-family: var(--pb-font-family);\n      ' : ''}font-size: var(--pb-base-font-size);
      color: var(--pb-color-text, inherit);
      background: var(--pb-color-background, transparent);
      margin: 0;
      padding: 0;
      min-height: 100%;
    }`;
}

export function writeIframeDocument(iframeDoc: Document, htmlString: string): void {
  const parsedDoc = new DOMParser().parseFromString(htmlString, 'text/html');

  // ساخت doctype
  if (parsedDoc.doctype) {
    const doctype = iframeDoc.implementation.createDocumentType(
      parsedDoc.doctype.name,
      parsedDoc.doctype.publicId,
      parsedDoc.doctype.systemId,
    );

    if (iframeDoc.doctype) {
      iframeDoc.removeChild(iframeDoc.doctype);
    }

    iframeDoc.insertBefore(doctype, iframeDoc.firstChild);
  }

  // اطمینان از وجود HTML element
  let html = iframeDoc.documentElement;

  if (!html) {
    html = iframeDoc.createElement('html');
    iframeDoc.appendChild(html);
  }

  // انتقال ویژگی‌های html
  for (const attr of Array.from(parsedDoc.documentElement.attributes)) {
    html.setAttribute(attr.name, attr.value);
  }

  // انتقال head
  let head = iframeDoc.head;

  if (!head) {
    head = iframeDoc.createElement('head');
    html.appendChild(head);
  }

  head.replaceChildren(...Array.from(parsedDoc.head.childNodes).map((node) => iframeDoc.importNode(node, true)));

  // انتقال body
  let body = iframeDoc.body;

  if (!body) {
    body = iframeDoc.createElement('body');
    html.appendChild(body);
  }

  for (const attr of Array.from(body.attributes)) {
    body.removeAttribute(attr.name);
  }

  for (const attr of Array.from(parsedDoc.body.attributes)) {
    body.setAttribute(attr.name, attr.value);
  }

  body.replaceChildren(...Array.from(parsedDoc.body.childNodes).map((node) => iframeDoc.importNode(node, true)));
}
