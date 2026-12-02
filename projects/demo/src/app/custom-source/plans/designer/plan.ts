import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, Inject, OnDestroy, type OnInit } from '@angular/core';
import { PlanSetting } from '../PlanSetting';
import { COMPONENT_DATA, ComponentDataContext, PageItem } from 'ngx-page-builder/core';
import { PageBuilderService } from 'ngx-page-builder/designer';
import { PLAN_DEFAULT_LAYOUT } from '../default-layout';
import { PlanBaseComponent } from '../plan-base';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'blc-plan',
  templateUrl: './plan.html',
  imports: [CommonModule],
  providers: [],
  styleUrl: './plan.scss',
})
export class PlanDesignerComponent extends PlanBaseComponent implements OnDestroy, OnInit {
  private readonly pb = inject(PageBuilderService);
  private context = inject<ComponentDataContext<PlanSetting>>(COMPONENT_DATA);
  protected readonly route = inject(ActivatedRoute);
  id = this.route.snapshot.params['id'];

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
