import { SourceItem } from 'ngx-page-builder/core';
import { SLIDER_BLOCK } from './slider/slider-definition';
import { TEXT_BOX_SOURCE } from './text-box/textbox.source';
import { PLANS_PREVIEW, PLANS_SOURCE } from './plans/plan-definition';
import { CHART_SOURCE } from './chart/definition';
import { INPUT_RANGE_SOURCE } from './input-range/definition';

export const CustomSourcesDesigner: SourceItem[] = [
  PLANS_SOURCE,
  SLIDER_BLOCK,
  TEXT_BOX_SOURCE,
  INPUT_RANGE_SOURCE,
  CHART_SOURCE,
];

export const CustomSourcesPreview: SourceItem[] = [
  PLANS_PREVIEW,
  SLIDER_BLOCK,
  TEXT_BOX_SOURCE,
  INPUT_RANGE_SOURCE,
  CHART_SOURCE,
];
