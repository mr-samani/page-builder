import {
  AfterViewInit,
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  createComponent,
  DOCUMENT,
  ElementRef,
  inject,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { DIALOG_DATA, NgxDialogModule } from 'ngx-kit/dialog';
import {
  DynamicDataStructure,
  IPagebuilderOutput,
  LibConsts,
  ViewMode,
  writeIframeDocument,
} from 'ngx-page-builder/core';
import { NgxPagePreviewComponent, providePagePreview } from 'ngx-page-builder/preview';

/**
 * دیالوگ پیش‌نمایش: فقط یک میزبان برای همان کامپوننت preview ی مستقل (`NgxPagePreviewComponent`) است.
 *
 * یک iframe با Application ی جداگانه می‌سازیم تا:
 *  - استایل‌های برنامه‌ی طراح (تم، Material، reset ها) به پیش‌نمایش نشت نکنند و فرم‌ها/المان‌ها همان‌طور که در خروجی نهایی
 *    هستند رندر شوند،
 *  - DOCUMENT ی همان Application برابر document ی iframe باشد؛ در نتیجه استایل کامپوننت‌های بلاک (حتی lazy ها)
 *    مستقیم داخل <head> ی iframe نوشته می‌شود و نیازی به کپی استایل از document اصلی نیست.
 * هیچ منطق استایل/رندر جداگانه‌ای اینجا نیست؛ همه‌ی آن در PagePreviewService است.
 */
@Component({
  templateUrl: './preview-dialog.component.html',
  styleUrls: ['./preview-dialog.component.scss'],
  imports: [NgxDialogModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreviewDialogComponent implements AfterViewInit, OnDestroy {
  private readonly iframe = viewChild.required<ElementRef<HTMLIFrameElement>>('previewIframe');
  private readonly hostDoc = inject(DOCUMENT);

  private iframeApp?: ApplicationRef;
  private previewRef?: ComponentRef<NgxPagePreviewComponent>;
  private destroyed = false;

  readonly dialogData = inject<{
    data: IPagebuilderOutput;
    dynamicData: DynamicDataStructure[];
    viewMode: ViewMode;
  }>(DIALOG_DATA);

  constructor() {
    // بلاک‌های سفارشی و CSS/JS عمومی همان‌هایی‌اند که در طراح تنظیم شده‌اند
    providePagePreview({
      customSources: LibConsts.SourceItemList.filter((x) => x.isUserDefined),
      publicCss: LibConsts.publicCss,
      publicJs: LibConsts.publicJs,
    });
  }

  ngAfterViewInit() {
    void this.loadPreview();
  }

  ngOnDestroy() {
    this.destroyed = true;
    this.previewRef?.destroy();
    this.iframeApp?.destroy();
  }

  private async loadPreview(): Promise<void> {
    const iframeDoc = this.iframe().nativeElement.contentDocument;
    if (!iframeDoc) return;

    // document ی خالی با doctype (standards-mode، مثل خروجی نهایی)
    iframeDoc.open();
    writeIframeDocument(
      iframeDoc,
      `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8"/>
        </head>
        <body dir="${this.dialogData.data.config.direction}">
          <div id="angular-app-root"></div>
        </body>
      </html>`,
    );
    iframeDoc.close();

    // مسیرهای نسبی (CSS عمومی، فونت، تصویر) باید مثل خودِ برنامه resolve شوند، نه نسبت به "/"
    const base = iframeDoc.createElement('base');
    base.href = this.hostDoc.baseURI;
    iframeDoc.head.prepend(base);

    const app = await createApplication({
      providers: [{ provide: DOCUMENT, useValue: iframeDoc }, ...LibConsts.providers],
    });
    if (this.destroyed) {
      app.destroy();
      return;
    }
    this.iframeApp = app;

    const ref = createComponent(NgxPagePreviewComponent, {
      environmentInjector: app.injector,
      hostElement: iframeDoc.getElementById('angular-app-root')!,
    });
    this.previewRef = ref;

    // viewMode قبل از data: رندر به آن وابسته است
    ref.setInput('viewMode', this.dialogData.viewMode);
    ref.setInput('dynamicData', this.dialogData.dynamicData);
    ref.setInput('data', this.dialogData.data);

    app.attachView(ref.hostView);
    ref.changeDetectorRef.detectChanges();
  }
}
