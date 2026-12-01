import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  Input,
  Renderer2,
  viewChild,
  ChangeDetectionStrategy,
  PendingTasks,
  input,
  effect,
  type OnInit,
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
  applyBlockStylesToDocument,
} from 'ngx-page-builder/core';
import { ClassManagerService } from 'ngx-page-builder/designer/services/class-manager.service';

@Component({
  standalone: true,
  selector: 'ngx-page-preview',
  templateUrl: './ngx-page-preview.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./ngx-page-preview.component.scss', '../../../core/styles/paper.scss'],
})
export class NgxPagePreviewComponent implements AfterViewInit, OnInit {
  @Input() doc = inject(DOCUMENT);

  public readonly previewService = inject(PagePreviewService);
  private readonly dynamicDataService = inject(DynamicDataService);
  private readonly cls = inject(ClassManagerService);
  private readonly pendingTasks = inject(PendingTasks);
  isPrintPage = false;
  @Input('dynamicData') set setDynamicData(val: DynamicDataStructure[]) {
    this.dynamicDataService.dynamicData = val;
    console.log('ngxPageBuilderDS', this.dynamicDataService.dynamicData);
  }

  readonly data = input.required<IPagebuilderOutput>();

  @Input({
    alias: 'viewMode',
    transform: validateViewMode,
  })
  set viewMode(val: ViewMode) {
    LibPreviewConsts.viewMode = val;
  }
  get viewMode() {
    return LibPreviewConsts.viewMode;
  }

  private paper = viewChild.required<ElementRef<HTMLElement>>('paper');

  constructor(
    private renderer: Renderer2,
    private chdRef: ChangeDetectorRef,
  ) {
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
  ngOnInit(): void {
    this.cls.initialize(this.paper().nativeElement);
  }
  ngAfterViewInit() {
    if (this.doc) {
      this.renderer.listen(this.doc, 'beforeprint', this.onBeforePrint.bind(this));
    }
    // ۴. اضافه کردن CSS های عمومی (Bootstrap و غیره)
    // اگر قبلاً در document بود (HTML ی SSR، یا ساخته‌شدن دوباره‌ی کامپوننت) دوباره اضافه نمی‌کنیم
    for (let css of LibPreviewConsts.publicCss) {
      const id = 'S_' + (css.split('/').pop()?.split('.').at(0) ?? 'publicCss-' + Math.random() * 10000);
      if (this.doc.getElementById(id)) continue;
      const s = this.doc.createElement('link');
      s.href = css;
      s.rel = 'stylesheet';
      s.type = 'text/css';
      s.id = id;
      this.doc.head.appendChild(s);
    }

    // ۵. اضافه کردن JavaScript های عمومی
    for (let js of LibPreviewConsts.publicJs) {
      const id = 'j_' + (js.split('/').pop()?.split('.').at(0) ?? 'publicJs-' + Math.random() * 10000);
      if (this.doc.getElementById(id)) continue;
      const j = this.doc.createElement('script');
      j.src = js;
      j.id = id;
      this.doc.head.appendChild(j);
    }
    // لینک‌های Bootstrap همین‌جا اضافه شدند؛ استایل بلاک‌ها را دوباره به انتهای head می‌بریم تا اولویت را از دست ندهد
    applyBlockStylesToDocument(this.doc, this.data().data, this.data().cssVariables);
  }

  /**
   * رندر preview. داخل PendingTasks است تا سرور (SSR) و حالت zoneless قبل از تمام شدن رندر
   * (import() ی lazy ی کامپوننت‌ها، async ها) HTML را serialize نکنند.
   */
  load(data: IPagebuilderOutput) {
    this.pendingTasks.run(() => this.render(data));
  }

  private async render(data: IPagebuilderOutput) {
    console.time('LoadPreview');
    // console.log('preview data ', data);
    if (data.styles && Array.isArray(data.styles)) {
      for (let f of data.styles) {
        // getElementById: اسم فایل می‌تواند space یا نقطه داشته باشد و در selector ی `style#name` خطا می‌دهد
        this.doc.getElementById(f.name)?.remove();

        const s = this.doc.createElement('style');
        s.id = f.name;
        s.innerHTML = f.data;
        this.doc.head.appendChild(s);
      }
    }
    // console.log(this.data);
    //setTimeout(async () => {
    const pageContainer = this.paper()?.nativeElement;
    if (pageContainer) {
      await this.previewService.initializePreview(pageContainer, data);
      pageContainer.classList.add(...this.previewService.containerClassName.split(' '));
    }
    // });
    console.timeEnd('LoadPreview');
  }

  onBeforePrint(event: Event): void {
    // لغو عملیات پیش‌فرض پرینت
    event.preventDefault();
    event.stopPropagation();
    this.isPrintPage = true;
    this.chdRef.detectChanges();
    setTimeout(() => {
      print();
    });
  }
}
