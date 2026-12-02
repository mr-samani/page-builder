import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { TR } from 'ngx-kit/lazy-i18n';
import { PagePreviewService, ComponentDataContext, COMPONENT_DATA, PageItem } from 'ngx-page-builder/core';
import { PLAN_DEFAULT_LAYOUT } from '../default-layout';
import { PlanBaseComponent } from '../plan-base';
import { PlanSetting } from '../PlanSetting';

@Component({
  selector: 'blc-plan-preview',
  templateUrl: './plan-preview.html',
  imports: [CommonModule, TR],
  styles: ``,
})
export class PlanPreviewComponent extends PlanBaseComponent implements OnInit, OnDestroy {
  private readonly previewService = inject(PagePreviewService);
  private context = inject<ComponentDataContext<PlanSetting>>(COMPONENT_DATA);

  constructor() {
    super();
    this.settings = this.context.data ?? new PlanSetting();
    this.maxFeatureShow.set(this.settings.maxFeatureShow);
  }

  ngOnInit() {
    this.render(new PageItem(PLAN_DEFAULT_LAYOUT), this.headerContainer().nativeElement);
  }

  ngOnDestroy() {
    this.settingChangeSubscription?.unsubscribe();
  }

  protected async render(item: PageItem, container: HTMLElement) {
    await this.previewService.createBlockElement(item, container);
  }
}
