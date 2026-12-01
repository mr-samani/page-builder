import type { PageBuilderConfig } from '../models/PageBuilderDto';

/**
 * ✅ منتظر می‌مونه تا همه فونت‌ها (حتی فونت‌های custom webfont) در صفحه لود بشن.
 * در مرورگرهایی که document.fonts پشتیبانی نمی‌شه، فوراً resolve می‌کنه.
 */
export function waitForFontsToLoad(timeout = 5000): Promise<void> {
  return new Promise((resolve, reject) => {
    // اگر API پشتیبانی نشه، رد نشو — فقط ادامه بده
    // on the server (Angular SSR) there is no global document / fonts API: nothing to wait for
    if (typeof document === 'undefined' || !('fonts' in document)) {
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
      if ((document as any).fonts.status === 'loaded') {
        finish(true);
        return;
      }

      // در غیر این صورت منتظر promise رسمی می‌مونیم
      (document as any).fonts.ready.then(() => finish(true)).catch(() => finish(false));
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

export function siteSettingsToCss(config: PageBuilderConfig): string {
  const s = config;

  // html همان viewport ی iframe است و اسکرول روی آن انجام می‌شود (مثل صفحه‌ی واقعی).
  // scrollbar بومی عمداً مخفی است: وجودش عرض layout را از عرض breakpoint کم می‌کرد؛ جایش scrollbar بیرونی می‌آید.
  // body یک بلاک معمولی است (مثل خروجی نهایی)؛ فقط ناحیه‌ی drop حداقل یک صفحه ارتفاع دارد (base-content.scss).
  return `html {
      height: 100%;
      overflow-y: auto;
      scrollbar-width: none;
      overscroll-behavior: contain;
    }
    html::-webkit-scrollbar { display: none; }
    body {
      --pb-font-family: ${s.fontFamily};
      --pb-base-font-size: ${s.baseFontSize ?? '16px'};
      --pb-color-text: ${s.color ?? 'inherit'};
      --pb-color-background: ${s.backgroundColor ?? 'inherit'};
      color-scheme: ${s.colorScheme};
      direction: ${s.direction};
      font-family: var(--pb-font-family);
      font-size: var(--pb-base-font-size);
      color: var(--pb-color-text, inherit);
      background: var(--pb-color-background, transparent);

      margin: 0;
      padding: 0;
      min-height: 100%;
    }`;
}
