import { HttpClient } from '@angular/common/http';
import { Component, inject, Input, signal, viewChild, type ElementRef } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { type PageItem, DynamicElementService } from 'ngx-page-builder/core';
import { type Subscription, map } from 'rxjs';
import { PlanSetting } from './PlanSetting';

@Component({ template: '' })
export class PlanBaseComponent {
  @Input() pageItem!: PageItem;

  readonly headerContainer = viewChild.required<ElementRef<HTMLDivElement>>('headerContainer');

  private readonly http = inject(HttpClient);

  settingChangeSubscription?: Subscription;
  settings = new PlanSetting();

  readonly maxFeatureShow = signal(this.settings.maxFeatureShow);
}
