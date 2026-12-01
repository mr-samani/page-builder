import { ChangeDetectorRef, DestroyRef, DOCUMENT, inject } from '@angular/core';
import { PageBuilderService } from '../services/page-builder.service';
import { ClassManagerService } from 'ngx-page-builder/core';

export class BaseComponent {
  protected pb = inject(PageBuilderService);
  protected doc = inject(DOCUMENT);
  protected chdRef = inject(ChangeDetectorRef);
  protected destroyRef = inject(DestroyRef);
  protected cls = inject(ClassManagerService);
}
