import { Injectable } from '@angular/core';
import { Notify } from 'ngx-kit/notify';
import { ISnippetList, ISnippet, filterTreeList } from 'ngx-page-builder/core';
import { ISnippetStore } from 'ngx-page-builder/designer';

@Injectable({
  providedIn: 'root',
})
export class SnippetService implements ISnippetStore {
  private _snippets: ISnippetList[] = [];

  constructor() {
    try {
      this._snippets = JSON.parse(localStorage.getItem('snippets') || '[]') || [];
    } catch (error) {
      this._snippets = [];
      console.error(error);
      Notify.error('Error on parse Snippets from localstorage!');
    }
  }

  getAllSnippets(filter: string): Promise<ISnippetList[]> {
    return new Promise<ISnippetList[]>((resolve, reject) => {
      const result = filterTreeList<ISnippetList, ISnippet>(this._snippets, {
        childrenFilter: (x) => x.name.includes(filter),
        childrenKeyName: 'items',
      });
      resolve(result);
    });
  }
  save(snippet: ISnippet): void {
    const cat = this._snippets.find((x) => x.category == snippet.category);
    if (cat) {
      cat.items.push(snippet);
    } else {
      this._snippets.push({ category: snippet.category ?? 'Default', items: [snippet] });
    }
    localStorage.setItem('snippets', JSON.stringify(this._snippets));
  }

  deleteSnippet(cat: ISnippetList, item: ISnippet, index: number): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      const finded = this._snippets.find((x) => x.category == cat.category);
      if (finded) {
        finded.items.splice(index, 1);
      }
      localStorage.setItem('snippets', JSON.stringify(this._snippets));
      resolve(true);
    });
  }
}
