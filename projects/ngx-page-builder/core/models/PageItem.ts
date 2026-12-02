import { ISourceOptions, SourceItem } from './SourceItem';
import { CustomComponent } from './CustomComponent';
import { DataSourceSetting } from './DataSourceSetting';
import { IPageItem } from '../contracts/IPageItem';
import { randomStrnig } from '../utiles/generateUUID';
import { cloneDeep } from '../utiles/clone-deep';
import { BlockCss } from '../contracts/IStyleSheetFile';

export class PageItem implements IPageItem {
  id: string = '';
  /** Registry key of the source definition used to create this block. */
  sourceId?: string;
  dataSource: DataSourceSetting;
  parent?: PageItem;
  el?: HTMLElement | null;
  children: PageItem[] = [];
  tag!: string;
  canHaveChild: boolean = false;
  /** content in html editor */
  content?: string;
  options?: ISourceOptions;

  /**
   * Disable movement of the source item
   * @example pagebreak cannot move to child items
   */
  disableMovement?: boolean = false;
  /**
   * disable move inner child item to outside of self list
   * @example prevent dragging child item of Item-Collection to another list
   */
  lockMoveInnerChild?: boolean = false;
  disableDelete?: boolean = false;
  isTemplateContainer?: boolean | undefined;
  //------------------------CUSTOM COMPONENT---------------------------
  /** custom component */
  customComponent?: CustomComponent;

  //---------------------------------------------------

  /**
   * item template collection
   * - NOTE: when pageItem has template, its children will be ignored on save.
   */
  template?: PageItem;

  classList: string[] = [];

  /** like color:white; */
  css?: BlockCss;

  constructor(data?: IPageItem, parent?: PageItem) {
    if (data) {
      for (var property in data) {
        if (property == 'children' || property == 'template') continue;
        if (Object.hasOwn(this, property)) (<any>this)[property] = (<any>data)[property];
      }
      if (data.children) {
        this.children = data.children.map((child) => new PageItem(child, this));
      }
      if (data.template) {
        this.template = new PageItem(data.template, this);
      }
    }

    if (!this.id) {
      this.id = randomStrnig(5);
    }
    if (parent) this.parent = parent;
    this.classList ??= [];

    this.dataSource ??= new DataSourceSetting();
  }
  static fromJSON(data: IPageItem): PageItem {
    const item = new PageItem(data);
    return item;
  }

  /**
   * @readonly
   */
  public get CanBeSetContent(): boolean {
    const isComponent = this.customComponent && typeof this.customComponent.component === 'function';
    return !(this.el?.tagName === 'IMG' || isComponent === true);
  }

  /**
   * @readonly
   */
  public get isImageTag(): boolean {
    return this.el?.tagName === 'IMG';
  }

  public get isLink(): boolean {
    return this.el?.tagName === 'A';
  }

  public static isImage(item: PageItem): boolean {
    return item.tag.toLowerCase() === 'img';
  }

  /**
   * Save element attribute
   * @param name attr
   * @param value value
   */
  public setItemAttribute(name: string, value: string) {
    if (!this.options) {
      this.options = {};
    }
    if (!this.options.attributes) {
      this.options.attributes = {};
    }
    this.options.attributes[name] = value;
  }

  public async getComponentInstance(sourceItemList: SourceItem[], preview = false) {
    if (this.customComponent && this.customComponent.componentKey) {
      const finded = sourceItemList.find((x) => x.customComponent?.componentKey === this.customComponent!.componentKey);
      if (finded) {
        this.customComponent = { ...this.customComponent, ...finded.customComponent! };
        const cc = this.customComponent;
        return await (preview && cc.previewComponent
          ? cc.previewComponent()
          : cc.component
            ? cc.component()
            : undefined);
      } else {
        console.error(`Custom component with key ${this.customComponent.componentKey} not found in CustomSources.`);
      }
    }
    return undefined;
  }

  public clone(parent?: PageItem): PageItem {
    let item = PageItem.fromJSON(cloneDeep(this));
    item.id = randomStrnig(5);
    // کلاس اختصاصی استایل (blk-<id>) باید به id جدید وصل شود، وگرنه کپی و اصل استایل مشترک پیدا می‌کنند
    item.classList = (item.classList ?? []).map((c) => (c.startsWith('blk-') ? `blk-${item.id}` : c));
    delete item.options?.events;
    delete item.options?.directives;
    delete item.options?.inputs;
    delete item.options?.outputs;
    item.parent = parent;

    if (item.children && item.children.length > 0) {
      item.children = item.children.map((m) => m.clone(item));
    }
    return item;
  }
}
