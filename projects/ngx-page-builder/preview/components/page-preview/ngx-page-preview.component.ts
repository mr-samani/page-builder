import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  Input,
  input,
  effect,
  PendingTasks,
  Renderer2,
  viewChild,
  ViewEncapsulation,
  ChangeDetectorRef,
} from '@angular/core';
import { Notify } from 'ngx-kit/notify';

import {
  validateViewMode,
  ViewMode,
  LibPreviewConsts,
  PagePreviewService,
  DynamicDataService,
  DynamicDataStructure,
  IPagebuilderOutput,
} from 'ngx-page-builder/core';

/**
 * پیش‌نمایش صفحه. مستقل از طراح است (بدون ClassManagerService):
 * استایل‌ها (CSS عمومی، فایل‌های کاربر، استایل بلاک‌ها، متغیرهای سراسری) یک‌بار و ثابت از روی `data`
 * توسط PagePreviewService → applyPageStylesToDocument روی `doc` نوشته می‌شوند.
 *
 * ViewEncapsulation.None: بلاک‌ها را DynamicElementService می‌سازد و attribute ی `_ngcontent` ندارند؛
 * با encapsulation ی emulated قاعده‌های کاغذ (.page-break ،.paper-inner ،* {box-sizing} ...) به آن‌ها نمی‌رسید.
 */
@Component({
  standalone: true,
  selector: 'ngx-page-preview',
  templateUrl: './ngx-page-preview.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./ngx-page-preview.component.scss', '../../../core/styles/page-paper.scss'],
})
export class NgxPagePreviewComponent implements AfterViewInit {
  /** document ی هدف؛ پیش‌فرض همان DOCUMENT ی Application (داخل iframe ی طراح همان document ی iframe است) */
  @Input() doc = inject(DOCUMENT);

  public readonly previewService = inject(PagePreviewService);
  private readonly dynamicDataService = inject(DynamicDataService);
  private readonly pendingTasks = inject(PendingTasks);
  private readonly renderer = inject(Renderer2);
  private readonly cdr = inject(ChangeDetectorRef);

  isPrintPage = false;

  @Input('dynamicData') set setDynamicData(val: DynamicDataStructure[]) {
    this.dynamicDataService.dynamicData = val;
  }

  readonly data = input.required<IPagebuilderOutput>();

  @Input({ alias: 'viewMode', transform: validateViewMode })
  set viewMode(val: ViewMode) {
    LibPreviewConsts.viewMode = val;
  }
  get viewMode() {
    return LibPreviewConsts.viewMode;
  }

  private readonly paper = viewChild.required<ElementRef<HTMLElement>>('paper');

  /** کلاس‌هایی که از render قبلی روی paper گذاشته‌ایم (تا با عوض شدن data یا viewMode کلاس مانده نماند) */
  private appliedClasses: string[] = [];

  constructor() {
    effect(() => {
      const d = this.data();
      if (!d || !d.config || !d.data) {
        console.warn('NgxPageBuilder', 'Input data not valid!');
        Notify.error('Input data not valid!');
        return;
      }
      this.load(d);
    });
  }

  ngAfterViewInit() {
    this.renderer.listen(this.doc, 'beforeprint', this.onBeforePrint.bind(this));
    this.loadPublicScripts();
  }

  /**
   * رندر preview. داخل PendingTasks است تا سرور (SSR) و حالت zoneless قبل از تمام شدن رندر
   * (import() ی lazy ی کامپوننت‌ها، async ها) HTML را serialize نکنند.
   */
  load(data: IPagebuilderOutput) {
    this.pendingTasks.run(() => this.render(data));
  }

  private async render(data: IPagebuilderOutput) {
    const container = this.paper().nativeElement;
    await this.previewService.initializePreview(container, data);

    container.classList.remove(...this.appliedClasses);
    this.appliedClasses = this.previewService.containerClassName.split(' ').filter(Boolean);
    container.classList.add(...this.appliedClasses);
  }

  /** JavaScript های عمومی (Bootstrap bundle و ...) — اگر قبلاً در document بود دوباره اضافه نمی‌شود */
  private loadPublicScripts() {
    for (const src of LibPreviewConsts.publicJs) {
      const id = 'j_' + (src.split('/').pop()?.split('.').at(0) ?? src);
      if (this.doc.getElementById(id)) continue;
      const script = this.doc.createElement('script');
      script.src = src;
      script.id = id;
      this.doc.head.appendChild(script);
    }
  }

  onBeforePrint(event: Event): void {
    // لغو عملیات پیش‌فرض پرینت
    event.preventDefault();
    event.stopPropagation();
    this.isPrintPage = true;
    this.cdr.detectChanges();
    setTimeout(() => (this.doc.defaultView ?? window).print());
  }
}
