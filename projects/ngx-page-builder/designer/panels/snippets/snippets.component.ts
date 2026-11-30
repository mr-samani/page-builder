import { ChangeDetectorRef, Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PBSnippetService } from '../../services/snippet/snippet.service';
import { LoadingComponent } from '../../controls/loading/loading.component';
import { NgxIconComponent } from 'ngx-page-builder/icons';
import { CommonModule } from '@angular/common';
import { ISnippet, LibConsts, type ISnippetList } from 'ngx-page-builder/core';
import { Notify } from 'ngx-kit/notify';
import { PbPanel } from '../panel.layout';
import { MSG } from 'ngx-kit/message';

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

  deleteItem(cat: ISnippetList, item: ISnippet, index: number) {
    MSG.question('Are you sure for DELETE?', item.name).afterClose.subscribe((r) => {
      if (r.isConfirmed) {
        item.loading = true;
        this.snippetService
          .deleteSnippet(cat, item, index)
          .finally(() => (item.loading = false))
          .then((p) => {
            if (p) {
              cat.items.splice(index, 1);
            }
            this.chdr.detectChanges();
          })
          .catch((error) => {
            Notify.error(error);
          });
      }
    });
  }
}
