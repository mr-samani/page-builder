import type { EnvironmentProviders, Provider } from '@angular/core';
import { CMSPage } from './CMSPage';
import { SourceItem } from './SourceItem';
import { StorageType } from './storage-type';
export class PageBuilderConfiguration {
  storageType?: StorageType = StorageType.LocalStorage;
  customSources?: SourceItem[];

  enableHistory?: boolean = false;
  enableShotcuts?: boolean = false;
  enableAddCssFile?: boolean = false;
  enableSaveAsSnippet?: boolean = false;
  enableCssVariable?: boolean = false;
  toolbarConfig?: PageBuilderToolbarConfig;

  canDeleteSnippet?: boolean = false;
  showSnippets?: boolean = false;
  publicCss?: string[] = [];
  publicJs?: string[] = [];

  /**
   * Providers for the Canvas Runtime (iframe application).
   *
   * These providers are registered in the Angular application created inside
   * the iframe, where custom blocks are instantiated and rendered.
   *
   * The Canvas Runtime runs as an independent Angular application and does NOT
   * inherit providers from the host application (Designer).
   *
   * Add any providers required by your custom blocks at runtime, such as:
   * - HttpClient configuration and HTTP interceptors
   * - Router configuration, if required
   * - Notification, logging, or other application-specific services
   * - Any other dependencies injected by custom block components
   *
   * If a service must be shared between the Designer and Canvas Runtime,
   * explicitly provide it here (e.g. using `useValue` for an existing instance).
   *
   * Note:
   * Providers used by custom block settings/configuration components in the
   * Designer application should NOT be added here. Those components run in the
   * host application and use its own dependency injection context.
   *
   * This separation allows the Canvas Runtime to work independently of the
   * host application and prevents accidental coupling between the Designer
   * and the rendered custom blocks.
   */
  providers: (Provider | EnvironmentProviders)[] = [];
}

export class PageBuilderToolbarConfig {
  showNewButton?: boolean = false;
  showOpenButton?: boolean = false;
  showSaveButton?: boolean = false;
  showPreviewButton?: boolean = true;
  showPrintButton?: boolean = true;
  showConfigButton?: boolean = true;
  showImportHtmlButton?: boolean = true;
  showExportHtmlButton?: boolean = true;
}
