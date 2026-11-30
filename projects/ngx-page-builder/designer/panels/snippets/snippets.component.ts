import { ChangeDetectorRef, Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PBSnippetService } from '../../services/snippet/snippet.service';
import { LoadingComponent } from '../../controls/loading/loading.component';
import { NgxIconComponent } from 'ngx-page-builder/icons';
import { CommonModule } from '@angular/common';
import { ISnippet, LibConsts, type ISnippetList } from 'ngx-page-builder/core';
import { Notify } from 'ngx-kit/notify';
import { PbPanel } from '../panel.layout';

@Component({
  selector: 'app-snippets',
  templateUrl: './snippets.component.html',
  styleUrls: ['./snippets.component.scss'],
  imports: [FormsModule, LoadingComponent, NgxIconComponent, CommonModule, PbPanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [PBSnippetService],
})
export class SnippetsComponent implements OnInit {
  snippets: ISnippetList[] = [];
  loading = true;
  search = '';

  canDeleteSnippet = LibConsts.canDeleteSnippet;
  constructor(
    private snippetService: PBSnippetService,
    private chdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.getList();
  }

  getList() {
    this.loading = true;
    this.snippetService
      .getAllSnippets(this.search)
      .finally(() => (this.loading = false))
      .then((p) => {
        this.snippets = p;
        this.chdr.detectChanges();
      })
      .catch((error) => {
        Notify.error(error);
      });
  }

  filterList() {
    this.snippets = [];
    this.getList();
  }

  ok(snippet: ISnippet) {
    if (!snippet) return;
    this.snippetService.addToForm(snippet).catch((err) => Notify.error(err instanceof Error ? err.message : err));
  }

  deleteItem(item: ISnippet, index: number) {
    item.loading = true;
    this.snippetService
      .deleteSnippet(item, index)
      .finally(() => (item.loading = false))
      .then((p) => {
        if (p) {
          this.snippets.splice(index, 1);
        }
        this.chdr.detectChanges();
      })
      .catch((error) => {
        Notify.error(error);
      });
  }
}
