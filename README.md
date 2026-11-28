# ngx-page-builder

**A visual page-building toolkit for creating configurable, reusable web pages with Angular.**

[![npm version](https://img.shields.io/npm/v/ngx-page-builder)](https://www.npmjs.com/package/ngx-page-builder)
[![npm downloads](https://img.shields.io/npm/dm/ngx-page-builder)](https://www.npmjs.com/package/ngx-page-builder)

- **Source repository:** https://github.com/mr-samani/page-builder
- **Maintainer:** [@mr-samani](https://github.com/mr-samani)
- **Related component toolkit:** [ngx-kit](https://github.com/mr-samani/ngx-kit)

## Overview

ngx-page-builder is an Angular project for building page experiences from reusable, configurable sections and components. It is intended for products that need more than a static page template: a structured page model, a visual editing workflow, reusable content blocks, and responsive presentation.

The project is designed around a schema-driven page-building approach. Page structure and component configuration are represented as data, allowing applications to manage and render configurable page experiences rather than hard-coding every page independently.

## Project capabilities

The project focuses on the following areas:

- **Visual page composition:** arrange reusable sections and components into a page.
- **Reusable blocks:** build page sections that can be configured and reused.
- **Responsive layouts:** define presentation behavior for different viewport sizes.
- **Dynamic content:** connect page components to application data sources.
- **Custom components:** extend the builder with application-specific UI.
- **Preview and rendering:** work with page previews and the runtime rendering pipeline.
- **Localization and direction:** support multilingual page experiences and RTL/LTR presentation.

The exact APIs and supported configuration options are defined by the source and feature documentation in this repository.

## Technology

- Angular 22
- TypeScript
- RxJS
- ngx-kit for shared UI building blocks
- TinyMCE integration for rich-text editing
- Highcharts integration for chart experiences

## Development setup

Requirements: a compatible Node.js version and npm.

Install dependencies:

```bash
npm install
```

Start the development application:

```bash
npm run start
```

The development server uses port `4322` by default.

Build the demo:

```bash
npm run build
```

Build the library (including the architecture boundary check):

```bash
npm run build:lib
```

Run tests:

```bash
npm test
```

Generate and validate icons:

```bash
npm run icons
npm run icons:check
```

## Repository structure

The repository contains the Angular library, demo application, shared implementation, and scripts used for architecture checks and icon generation. Explore the `projects` and `scripts` directories to find the implementation and development tooling.

## Related project

[ngx-kit](https://github.com/mr-samani/ngx-kit) provides reusable Angular components and utilities used across the ecosystem. Its [documentation and demo](https://mr-samani.github.io/ngx-kit/) show the component APIs and usage examples.

## Contributing

Issues and focused pull requests are welcome. When reporting a problem, include:

- Angular and Node.js versions
- Browser and operating system
- Minimal reproduction or relevant source excerpt
- Expected behavior and actual behavior
- Steps to reproduce

## License

See the repository's [LICENSE](LICENSE) file.
