import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const BACKGROUND: Record<Theme, string> = { light: '#f8f5f2', dark: '#1f1d1d' };

/**
 * Light and dark theme. The script in index.html sets it before the first paint, from
 * the choice of the visitor or else from the system. This service switches it.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly window = this.document.defaultView;

  readonly theme = signal<Theme>('light');

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || !this.window) return;
    const system = this.window.matchMedia('(prefers-color-scheme: dark)');
    this.apply(this.root.dataset['theme'] === 'dark' ? 'dark' : 'light');
    system.addEventListener('change', () => this.apply(this.stored() ?? (system.matches ? 'dark' : 'light')));
    // Another tab
    this.window.addEventListener('storage', ({ key, newValue }) => {
      if (key === 'theme' && (newValue === 'light' || newValue === 'dark')) this.apply(newValue);
    });
  }

  /** The new theme opens in a circle from the click, as on shellui.com and seven23.io. */
  toggle(event: MouseEvent) {
    const theme = this.theme() === 'dark' ? 'light' : 'dark';
    try {
      this.window!.localStorage.setItem('theme', theme);
    } catch {
      // Private windows can refuse storage: the choice then lasts for this visit.
    }
    if (!this.document.startViewTransition || this.window!.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.apply(theme);
      return;
    }
    // A click from the keyboard has no position: open from the middle of the button.
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.root.style.setProperty('--x', `${event.detail ? event.clientX : box.left + box.width / 2}px`);
    this.root.style.setProperty('--y', `${event.detail ? event.clientY : box.top + box.height / 2}px`);
    this.document.startViewTransition(async () => {
      this.apply(theme);
      await this.loadImages(theme);
    });
  }

  /** The images made for this theme that are on the screen, or it would open on empty places. */
  private loadImages(theme: Theme) {
    const height = this.window!.innerHeight;
    const images = [...this.document.querySelectorAll<HTMLImageElement>(`img.for-${theme}`)].filter(image => {
      const { top, bottom } = image.getBoundingClientRect();
      return bottom > 0 && top < height;
    });
    if (!images.length) return;
    return Promise.race([
      Promise.allSettled(images.map(image => image.decode())),
      new Promise(resolve => setTimeout(resolve, 600)),
    ]);
  }

  private stored(): Theme | null {
    try {
      const theme = this.window!.localStorage.getItem('theme');
      return theme === 'light' || theme === 'dark' ? theme : null;
    } catch {
      return null;
    }
  }

  private apply(theme: Theme) {
    this.root.dataset['theme'] = theme;
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BACKGROUND[theme]);
    this.theme.set(theme);
  }
}
