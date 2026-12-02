import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, Inject, OnDestroy, type OnInit } from '@angular/core';
import { PlanSetting } from '../PlanSetting';
import { COMPONENT_DATA, ComponentDataContext, PageItem } from 'ngx-page-builder/core';
import { PageBuilderService } from 'ngx-page-builder/designer';
import { PLAN_DEFAULT_LAYOUT } from '../default-layout';
import { TR } from 'ngx-kit/lazy-i18n';
import { PlanBaseComponent } from '../plan-base';

@Component({
  selector: 'blc-plan',
  templateUrl: './plan.component.html',
  imports: [CommonModule, TR],
  providers: [],
  styles: `
    :host: {
      display: block;
    }
  `,
})
export class PlanDesignerComponent extends PlanBaseComponent implements OnDestroy, OnInit {
  private readonly pb = inject(PageBuilderService);
  private context = inject<ComponentDataContext<PlanSetting>>(COMPONENT_DATA);

  constructor(private chdr: ChangeDetectorRef) {
    super();
    this.settings = this.context.data ?? new PlanSetting();
    this.maxFeatureShow.set(this.settings.maxFeatureShow);
    this.settingChangeSubscription = this.context.onChange.subscribe((data) => {
      this.settings = data;
      this.maxFeatureShow.set(this.settings.maxFeatureShow);
      this.chdr.detectChanges();
    });
  }

  ngOnInit(): void {
    this.render(new PageItem(PLAN_DEFAULT_LAYOUT), this.headerContainer().nativeElement);
  }
  ngOnDestroy() {
    // if (this.plan) {
    //   this.plan.dispose();
    // }
    if (this.settingChangeSubscription) {
      this.settingChangeSubscription.unsubscribe();
    }
  }

  protected async render(item: PageItem, container: HTMLElement): Promise<void> {
    await this.pb.createBlockElement(true, item, container);
  }
}
