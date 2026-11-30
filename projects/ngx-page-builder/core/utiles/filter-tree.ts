export type TreeSearchMode = 'all' | 'parent' | 'children';

export interface TreeSearchOptions<PARENT, CHILD> {
  /**
   * نام فیلد فرزندان
   * @default children
   */
  childrenKeyName?: string;

  /**
   * نحوه جستجو:
   * all      => دسته‌بندی و فرزندان
   * parent   => فقط دسته‌بندی‌ها
   * children => فقط فرزندان
   * @default all
   */
  mode?: TreeSearchMode;

  /**
   * شرط جستجوی دسته‌بندی
   */
  parentFilter?: (item: PARENT) => boolean;

  /**
   * شرط جستجوی فرزندان
   */
  childrenFilter?: (item: CHILD, parent: PARENT) => boolean;

  /**
   * وقتی دسته‌بندی Match شد، فرزندان آن حفظ شوند؟
   * @default true
   */
  keepChildrenOnParentMatch?: boolean;

  /**
   * وقتی فرزند Match شد، والد حفظ شود؟
   * @default true
   */
  keepParentOnChildMatch?: boolean;
}

export function filterTreeList<PARENT extends object, CHILD extends object = PARENT>(
  data: PARENT[],
  options: TreeSearchOptions<PARENT, CHILD>,
): PARENT[] {
  if (!Array.isArray(data) || !data.length) return [];

  const {
    childrenKeyName = 'children',
    mode = 'all',
    parentFilter,
    childrenFilter,
    keepChildrenOnParentMatch = true,
    keepParentOnChildMatch = true,
  } = options;

  const filterNode = (parent: PARENT): PARENT | null => {
    const children = (parent as Record<string, unknown>)[childrenKeyName];

    const hasChildren = Array.isArray(children);

    const parentMatched = mode !== 'children' && (parentFilter?.(parent) ?? false);

    if (parentMatched && keepChildrenOnParentMatch) {
      return parent;
    }

    if (mode === 'parent') {
      return parentMatched ? parent : null;
    }

    const filteredChildren = hasChildren
      ? (children as CHILD[]).filter((child) => {
          return childrenFilter?.(child, parent) ?? false;
        })
      : [];

    if (filteredChildren.length) {
      if (keepParentOnChildMatch) {
        return {
          ...parent,
          [childrenKeyName]: filteredChildren,
        };
      }

      return null;
    }

    return parentMatched ? parent : null;
  };

  return data.map(filterNode).filter((item): item is PARENT => item !== null);
}
