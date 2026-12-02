import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  EventEmitter,
  forwardRef,
  inject,
  Output,
  Renderer2,
  signal,
  type OnDestroy,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MenuDialog } from '../../extensions/menu-dialog/menu-dialog.component';
import { getPointerPosition, IPosition } from './getPointerPosition';
import { IPosValue, SPACING_SIDES, SPACING_UNITS, SpacingSide, SpacingUnit } from './IPosValue';
import { ISpacingModel, ISpacingRaw, ISpacingUnits, SpacingBox } from './ISpacingModel';
import { SpacingFormatter } from './SpacingFormatter';
import { emptyUnits, parseSpacingBox, parseSpacingToken, validateSpacing } from './validateSpacing';

//==================================================================================
// Static config
//==================================================================================

interface BoxShape {
  side: SpacingSide;
  /** cursor هم‌جهتِ رفتارِ درگ: margin = به‌سمت بیرون ، padding = به‌سمت داخل */
  cursor: string;
  d: string;
  /** شفافیت لایه‌ی سفید روی شکل */
  overlay: number;
  /** شفافیت گرادیان بالای شکل (اختیاری) */
  gradient?: number;
}

interface BoxConfig {
  box: SpacingBox;
  label: string;
  width: number;
  height: number;
  /** ارتفاع ماسک (در طراحی اصلی padding دو پیکسل کمتر از svg است) */
  maskHeight: number;
  rx: number;
  /** سوراخ داخلی ماسک */
  hole: { x: number; y: number; w: number; h: number };
  shapes: BoxShape[];
}

const BOX_CONFIGS: readonly BoxConfig[] = [
  {
    box: 'margin',
    label: 'MARGIN',
    width: 254,
    height: 112,
    maskHeight: 112,
    rx: 4,
    hole: { x: 35, y: 23, w: 154, h: 66 },
    shapes: [
      { side: 'top', cursor: 'n-resize', d: 'm0,0 h224 l-36,24 h-152 l-36,-24z', overlay: 0.12, gradient: 0.02 },
      { side: 'right', cursor: 'e-resize', d: 'm224,0 v112 l-36,-24 v-64 l36,-24z', overlay: 0.094 },
      { side: 'bottom', cursor: 's-resize', d: 'm0,112 h224 l-36,-24 h-152 l-36,24z', overlay: 0.064 },
      { side: 'left', cursor: 'w-resize', d: 'm0,0 v112 l36,-24 v-64 l-36,-24z', overlay: 0.094 },
    ],
  },
  {
    box: 'padding',
    label: 'PADDING',
    width: 150,
    height: 62,
    maskHeight: 60,
    rx: 2,
    hole: { x: 35, y: 23, w: 80, h: 14 },
    shapes: [
      { side: 'top', cursor: 's-resize', d: 'm0,0 h150 l-36,24 h-78 l-36,-24z', overlay: 0.064 },
      { side: 'right', cursor: 'w-resize', d: 'm150,0 v60 l-36,-24 v-12 l36,-24z', overlay: 0.094 },
      { side: 'bottom', cursor: 'n-resize', d: 'm0,60 h150 l-36,-24 h-78 l-36,24z', overlay: 0.12, gradient: 0.02 },
      { side: 'left', cursor: 'e-resize', d: 'm0,0 v60 l36,-24 v-12 l-36,-24z', overlay: 0.094 },
    ],
  },
];

/**
 * جهت درگ هر دسته. با cursor ها یکی است:
 *  - margin: کشیدن به‌سمت بیرون مقدار را زیاد می‌کند
 *  - padding: کشیدن به‌سمت داخل مقدار را زیاد می‌کند
 * (نسخه‌ی قبل برای margin بالا/پایین و padding چپ/راست جهت را برعکس می‌گرفت.)
 */
const DRAG_RULE: Record<SpacingBox, Record<SpacingSide, { axis: 'x' | 'y'; sign: 1 | -1 }>> = {
  margin: {
    top: { axis: 'y', sign: -1 },
    right: { axis: 'x', sign: 1 },
    bottom: { axis: 'y', sign: 1 },
    left: { axis: 'x', sign: -1 },
  },
  padding: {
    top: { axis: 'y', sign: 1 },
    right: { axis: 'x', sign: -1 },
    bottom: { axis: 'y', sign: -1 },
    left: { axis: 'x', sign: 1 },
  },
};

/** هر پیکسل درگ چقدر مقدار را عوض کند (در rem/em/% یک پیکسل نباید یک واحد کامل باشد) */
const DRAG_STEP: Record<SpacingUnit, number> = { px: 1, rem: 0.05, em: 0.05, '%': 0.25, vw: 0.1, vh: 0.1 };

const SLIDER: Record<SpacingUnit, { max: number; step: number }> = {
  px: { max: 200, step: 1 },
  rem: { max: 20, step: 0.1 },
  em: { max: 20, step: 0.1 },
  '%': { max: 100, step: 1 },
  vw: { max: 50, step: 0.5 },
  vh: { max: 50, step: 0.5 },
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
let uidCounter = 0;

//==================================================================================

@Component({
  selector: 'spacing-control',
  templateUrl: './spacing-control.component.html',
  styleUrls: ['./spacing-control.component.scss'],
  standalone: true,
  imports: [MenuDialog],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SpacingControlComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpacingControlComponent implements ControlValueAccessor, OnDestroy {
  /**
   * شیء style جدید (کپی، نه همان ورودی) با هر تغییر.
   * ⚠️ eventِ native `change` ی input های داخلی هم تا host بالا می‌آید؛ در template جلویش گرفته شده
   * تا handler والد اشتباهاً یک Event به‌جای style نگیرد.
   */
  @Output() change = new EventEmitter<Partial<CSSStyleDeclaration>>();

  /** برای id یکتای mask/gradient در svg (چند نمونه‌ی کنترل در یک صفحه با هم تداخل نکنند) */
  protected readonly uid = `spc${++uidCounter}`;
  protected readonly boxes = BOX_CONFIGS;
  protected readonly units_list = SPACING_UNITS;

  spacing: ISpacingModel = {
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
  };
  units: ISpacingUnits = { margin: emptyUnits(), padding: emptyUnits() };
  raw: ISpacingRaw = { margin: {}, padding: {} };

  isDragging = signal(false);
  disabled = signal(false);
  previousXY: IPosition = { x: 0, y: 0 };
  dragItem: SpacingBox = 'margin';
  pos: SpacingSide = 'top';
  previousValue = 0;
  customValueMOP?: SpacingBox;
  customValueP?: SpacingSide;
  customValueName?: string;
  style: Partial<CSSStyleDeclaration> = {};

  protected readonly doc = inject(DOCUMENT);
  protected readonly renderer = inject(Renderer2);
  private readonly cdr = inject(ChangeDetectorRef);

  onChange: (_: Partial<CSSStyleDeclaration> | undefined) => void = () => {};
  onTouched: () => void = () => {};

  private removeMove?: () => void;
  private removeUp?: () => void;
  private removeCancel?: () => void;

  ngOnDestroy(): void {
    this.stopDrag();
  }

  //---------------- ControlValueAccessor ----------------

  writeValue(val: Partial<CSSStyleDeclaration> | undefined): void {
    // کپی می‌گیریم تا هرگز شیء والد را در جا تغییر ندهیم (تغییر در جا = OnPush/signal والد چیزی نمی‌فهمد)
    this.style = { ...(val ?? {}) };
    for (const box of ['margin', 'padding'] as const) {
      const parsed = parseSpacingBox(this.style[box], this.longhandsOf(box));
      this.spacing[box] = parsed.values;
      this.units[box] = parsed.units;
      this.raw[box] = parsed.raw;
    }
    // writeValue فقط نمایش را به‌روز می‌کند. قبلاً اینجا onChange/change.emit هم صدا زده می‌شد:
    // فرم را dirty می‌کرد و گاهی حلقه‌ی write → change → write می‌ساخت.
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (_: Partial<CSSStyleDeclaration> | undefined) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
    if (isDisabled) this.stopDrag();
    this.cdr.markForCheck();
  }

  //---------------- model → style ----------------

  private longhandsOf(box: SpacingBox): Partial<Record<SpacingSide, string>> {
    const st = this.style as unknown as Record<string, string | undefined>;
    const out: Partial<Record<SpacingSide, string>> = {};
    for (const side of SPACING_SIDES) out[side] = st[`${box}${cap(side)}`];
    return out;
  }

  /** فقط همان دسته‌ای را که کاربر عوض کرده می‌نویسد (قبلاً padding: 0px هم ناخواسته روی کلاس‌ها نوشته می‌شد) */
  private commit(box: SpacingBox): void {
    const validated = validateSpacing(this.spacing[box], box === 'margin', box === 'margin');
    this.spacing[box] = validated;

    const next = { ...this.style } as unknown as Record<string, string>;
    next[box] = SpacingFormatter.formatSpacingToCSS(validated, this.units[box], this.raw[box]);
    // اگر longhand (marginTop ، ...) در style بود، بعد از shorthand می‌ماند و تغییر را بی‌اثر می‌کرد → پاک می‌شود
    for (const side of SPACING_SIDES) {
      const key = `${box}${cap(side)}`;
      if (next[key]) next[key] = '';
    }

    this.style = next as unknown as Partial<CSSStyleDeclaration>;
    this.onChange(this.style);
    this.change.emit(this.style);
    this.cdr.markForCheck();
  }

  /** سازگاری با API قبلی؛ بدون آرگومان هر دو دسته را می‌نویسد */
  update(box?: SpacingBox): void {
    if (box) this.commit(box);
    else {
      this.commit('margin');
      this.commit('padding');
    }
  }

  //---------------- drag ----------------

  onPointerDown(ev: PointerEvent, mOp: SpacingBox, p: SpacingSide): void {
    if (this.disabled() || (ev.button ?? 0) !== 0) return;
    ev.preventDefault(); // انتخاب متن / drag پیش‌فرض مرورگر وسط درگ نباشد
    this.stopDrag();

    this.dragItem = mOp;
    this.pos = p;
    const cur = this.spacing[mOp][p];
    // auto و var()/calc() نقطه‌ی شروع عددی ندارند → از 0
    this.previousValue = this.raw[mOp][p] !== undefined || typeof cur !== 'number' ? 0 : cur;
    this.previousXY = getPointerPosition(ev);
    this.isDragging.set(true);

    this.removeUp = this.renderer.listen(this.doc, 'pointerup', () => this.stopDrag());
    this.removeCancel = this.renderer.listen(this.doc, 'pointercancel', () => this.stopDrag());
    this.removeMove = this.renderer.listen(this.doc, 'pointermove', (e: PointerEvent) => this.onPointerMove(e));
    // عمداً update() صدا زده نمی‌شود: فقط کلیک بدون حرکت نباید یک تغییر/history ی خالی بسازد
  }

  onPointerUp(_ev?: PointerEvent): void {
    this.stopDrag();
  }

  private stopDrag(): void {
    this.removeMove?.();
    this.removeUp?.();
    this.removeCancel?.();
    this.removeMove = this.removeUp = this.removeCancel = undefined;
    if (this.isDragging()) {
      this.isDragging.set(false);
      this.cdr.markForCheck();
    }
  }

  onPointerMove(ev: PointerEvent): void {
    if (!this.isDragging()) return;
    const { dragItem: box, pos: side } = this;
    const p = getPointerPosition(ev);
    const rule = DRAG_RULE[box][side];
    const offset = rule.axis === 'x' ? p.x - this.previousXY.x : p.y - this.previousXY.y;

    const unit = this.units[box][side];
    let v = this.previousValue + offset * rule.sign * DRAG_STEP[unit];
    v = unit === 'px' ? Math.round(v) : Math.round(v * 100) / 100;
    if (box === 'padding' && v < 0) v = 0;

    const cur = this.spacing[box][side];
    const hadRaw = this.raw[box][side] !== undefined;
    // auto / var() / calc() تا وقتی واقعاً حرکتی نشده دست‌نخورده بمانند
    if ((hadRaw || cur === 'auto') && v === this.previousValue) return;
    if (!hadRaw && cur === v) return;

    delete this.raw[box][side];
    this.spacing[box][side] = v;
    this.commit(box);
  }

  //---------------- display ----------------

  /** متن دکمه‌ی هر ضلع: عدد (px بدون پسوند)، واحد دیگر با پسوند، یا متن خام var()/calc() */
  display(box: SpacingBox, side: SpacingSide): string {
    const raw = this.raw[box][side];
    if (raw) return raw;
    const v = this.spacing[box][side];
    if (v === 'auto') return 'auto';
    const unit = this.units[box][side];
    return unit === 'px' ? String(v ?? 0) : `${v ?? 0}${unit}`;
  }

  //---------------- custom value popup ----------------

  open(popup: MenuDialog, mOp: SpacingBox, p: SpacingSide, label: string): void {
    this.customValueMOP = mOp;
    this.customValueP = p;
    this.customValueName = label;
    popup.showModal();
  }

  /** مقدار فعلی ضلع در حال ویرایش (برای template) */
  get custom(): { value: number | 'auto'; unit: SpacingUnit; raw?: string; min: number; max: number; step: number } | null {
    if (!this.customValueMOP || !this.customValueP) return null;
    const box = this.customValueMOP;
    const side = this.customValueP;
    const unit = this.units[box][side];
    const s = SLIDER[unit];
    return {
      value: this.spacing[box][side] ?? 0,
      unit,
      raw: this.raw[box][side],
      min: box === 'padding' ? 0 : -s.max,
      max: s.max,
      step: s.step,
    };
  }

  /** مقدار ضلع در حال ویرایش را می‌گذارد. val=undefined (مثل eventِ بی‌مقدار) دیگر مقدار را undefined/0 نمی‌کند. */
  updateCustomValue(val?: number | 'auto'): void {
    if (!this.customValueMOP || !this.customValueP || val === undefined) return;
    const box = this.customValueMOP;
    const side = this.customValueP;
    if (val === 'auto' && box === 'padding') return; // padding: auto ندارد
    if (typeof val === 'number' && !Number.isFinite(val)) return;
    this.spacing[box][side] = val;
    delete this.raw[box][side];
    this.commit(box);
  }

  onCustomNumber(ev: Event): void {
    const n = (ev.target as HTMLInputElement).valueAsNumber;
    if (Number.isNaN(n)) return; // فیلد خالی / در حال تایپ «-» ؛ منتظر عدد معتبر می‌مانیم
    this.updateCustomValue(n);
  }

  onCustomUnit(ev: Event): void {
    if (!this.customValueMOP || !this.customValueP) return;
    const unit = (ev.target as HTMLSelectElement).value as SpacingUnit;
    if (!SPACING_UNITS.includes(unit)) return;
    const box = this.customValueMOP;
    const side = this.customValueP;
    this.units[box][side] = unit;
    if (this.raw[box][side] !== undefined) {
      delete this.raw[box][side];
      this.spacing[box][side] = 0;
    }
    this.commit(box);
  }

  /** ورودی متنی: `12px` ، `2rem` ، `auto` ، `var(--gap)` ، `calc(...)` */
  onCustomText(ev: Event): void {
    if (!this.customValueMOP || !this.customValueP) return;
    const text = (ev.target as HTMLInputElement).value.trim();
    if (!text) return;
    const box = this.customValueMOP;
    const side = this.customValueP;
    const parsed = parseSpacingToken(text, this.units[box][side]);
    if (parsed.value === 'auto' && box === 'padding') return;
    this.spacing[box][side] = parsed.value;
    this.units[box][side] = parsed.unit;
    if (parsed.raw !== undefined) this.raw[box][side] = parsed.raw;
    else delete this.raw[box][side];
    this.commit(box);
  }
}
