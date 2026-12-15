import { Directive, ElementRef, Injectable, OnDestroy, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PostHeader {
  readonly atTop = signal<boolean | null>(null);
  readonly overCover = signal(false);
}

// Bind directly to the scrolling element. Angular removes the listener when
// the route leaves, even while its fade-out is still on screen.
@Directive({
  selector: '[appPostHeader]',
  host: { '(scroll)': 'update()' },
})
export class PostHeaderDirective implements OnDestroy {
  private readonly header = inject(PostHeader);

  private readonly page = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    this.header.atTop.set(true);
    this.header.overCover.set(this.page.hasAttribute('data-cover'));
  }

  update() {
    const page = this.page;
    // Separate thresholds prevent flickering during small trackpad movements.
    if (page.scrollTop <= 4) this.header.atTop.set(true);
    if (page.scrollTop >= 24) this.header.atTop.set(false);
    const cover = page.querySelector<HTMLElement>('.cover');
    this.header.overCover.set(!!cover && cover.offsetHeight - page.scrollTop > 50);
  }

  ngOnDestroy() {
    this.header.atTop.set(null);
    this.header.overCover.set(false);
  }
}
