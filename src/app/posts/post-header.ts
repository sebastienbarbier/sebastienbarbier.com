import { Directive, ElementRef, Injectable, OnDestroy, computed, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PostHeader {
  readonly atTop = signal<boolean | null>(null);
  readonly textColor = signal<'black' | 'white' | null>(null);
  readonly backdrop = signal<'cover' | 'page' | 'footer'>('cover');
  readonly useWhiteText = computed(() => {
    const backdrop = this.backdrop();
    return backdrop === 'footer' || (backdrop === 'cover' && this.textColor() === 'white');
  });
  /** On a light cover, whatever the theme. */
  readonly useBlackText = computed(() => this.backdrop() === 'cover' && this.textColor() === 'black');
}

// Bind directly to the scrolling element. Angular removes the listener when
// the route leaves, even while its fade-out is still on screen.
@Directive({
  selector: '[appPostHeader]',
  host: { '(scroll)': 'update()', '(window:resize)': 'update()' },
})
export class PostHeaderDirective implements OnDestroy {
  private readonly header = inject(PostHeader);

  private readonly page = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    this.header.atTop.set(true);
    this.header.backdrop.set('cover');
  }

  update() {
    const page = this.page;
    // Separate thresholds prevent flickering during small trackpad movements.
    if (page.scrollTop <= 4) this.header.atTop.set(true);
    if (page.scrollTop >= 24) this.header.atTop.set(false);

    const article = page.querySelector('article');
    const menu = page.ownerDocument.querySelector('header.posts-header label[for="navigation"]');
    if (!article || !menu) return;
    const { top, height } = menu.getBoundingClientRect();
    const menuY = top + height / 2;
    const cover = article.querySelector('.cover-frame')?.getBoundingClientRect();
    const footer = page.querySelector('route-footer footer')?.getBoundingClientRect();
    if (footer && footer.top <= menuY && footer.bottom > menuY) {
      this.header.backdrop.set('footer');
    } else if (cover && cover.top <= menuY && cover.bottom > menuY) {
      this.header.backdrop.set('cover');
    } else {
      this.header.backdrop.set('page');
    }
  }

  ngOnDestroy() {
    this.header.atTop.set(null);
    this.header.textColor.set(null);
  }
}
