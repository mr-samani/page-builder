import { ISnippetList, ISnippet } from 'ngx-page-builder/core';
import { filterTreeList } from 'ngx-page-builder/core';

export interface ISnippetStore {
  save(snippet: ISnippet): void | Promise<void>;
  getAllSnippets(filter?: string): Promise<ISnippetList[]>;
  deleteSnippet(cat: ISnippetList, item: ISnippet, index: number): Promise<boolean>;
}

export class SnippetStore implements ISnippetStore {
  private _snippets: ISnippetList[] = [];

  save(snippet: ISnippet) {
    const cat = this._snippets.find((x) => x.category == snippet.category);
    if (cat) {
      cat.items.push(snippet);
    } else {
      this._snippets.push({ category: snippet.category ?? 'Default', items: [snippet] });
    }
  }

  getAllSnippets(filter?: string): Promise<ISnippetList[]> {
    return new Promise<ISnippetList[]>((resolve, reject) => {
      if (filter == null || filter == undefined) {
        resolve(this._snippets);
        return;
      }
      const result = filterTreeList<ISnippetList, ISnippet>(this._snippets, {
        childrenFilter: (x) => x.name?.toLowerCase()?.includes(filter?.toLowerCase()),
        childrenKeyName: 'items',
      });
      resolve(result);
    });
  }

  deleteSnippet(cat: ISnippetList, item: ISnippet, index: number): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      const finded = this._snippets.find((x) => x.category == cat.category);
      if (finded) {
        finded.items.splice(index, 1);
      }
      resolve(true);
    });
  }
}
