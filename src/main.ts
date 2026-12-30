import { enableProdMode, provideZoneChangeDetection } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

document.addEventListener('DOMContentLoaded', () => {
  platformBrowserDynamic().bootstrapModule(AppModule, { applicationProviders: [provideZoneChangeDetection()], });
});

// Each new selection of text takes the next of three colors. See _tokens.scss.
let color = 0;
let selected = false;
document.addEventListener('selectionchange', () => {
  const wasSelected = selected;
  selected = !document.getSelection()!.isCollapsed;
  if (selected && !wasSelected) {
    document.documentElement.style.setProperty('--selection', `var(--sys-color-selection-${color++ % 3})`);
  }
});
