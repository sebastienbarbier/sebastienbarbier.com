import { DOCUMENT } from '@angular/common';
import { afterNextRender, Directive, ElementRef, inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

/** Where the visitor was on each page, by address. */
@Injectable({ providedIn: 'root' })
class Positions {
  readonly byAddress = new Map<string, number>();
}

/**
 * On the scrolling element of a page with photos or screenshots. Coming back from one of them,
 * the page is where it was, with the last one seen on the screen.
 */
@Directive({
  selector: '[appComeBack]',
  host: { '(click)': 'save()' },
})
export class ComeBackDirective {
  private readonly page = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly positions = inject(Positions);
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly address: string;

  constructor() {
    const router = inject(Router);
    const navigation = router.currentNavigation();
    this.address = navigation?.finalUrl?.toString() ?? router.url;
    const previous = navigation?.previousNavigation?.finalUrl?.toString();
    if (previous?.startsWith(`${this.address}/`)) afterNextRender(() => this.comeBack(previous));
  }

  save() {
    this.positions.byAddress.set(this.address, this.page.scrollTop);
  }

  private comeBack(previous: string) {
    this.page.scrollTop = this.positions.byAddress.get(this.address) ?? 0;
    const photo = this.page.querySelector(`a[href=${JSON.stringify(previous)}]`);
    if (!photo) return;
    const { top, bottom } = photo.getBoundingClientRect();
    if (top < 0 || bottom > this.view!.innerHeight) photo.scrollIntoView({ block: 'center' });
  }
}
