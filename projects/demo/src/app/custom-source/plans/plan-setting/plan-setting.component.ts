import { Component, inject, Inject, OnInit } from '@angular/core';
import { COMPONENT_DATA, ComponentDataContext } from 'ngx-page-builder/core';
import { PlanSetting } from '../PlanSetting';
import { FormsModule } from '@angular/forms';
import { MSG } from 'ngx-kit/message';
import { TR } from 'ngx-kit/lazy-i18n';

@Component({
  selector: 'app-plan-setting',
  templateUrl: './plan-setting.component.html',
  styleUrls: ['./plan-setting.component.scss'],

  imports: [FormsModule, TR],
})
export class PlanSettingComponent implements OnInit {
  settings: PlanSetting;

  private context = inject<ComponentDataContext<PlanSetting>>(COMPONENT_DATA);
  constructor() {
    this.settings = this.context.data || new PlanSetting();
  }

  ngOnInit() {}

  update() {
    this.context.onChange.next(this.settings);
  }
}
