import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, Injector } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

type Kind = 'title' | 'text' | 'picture' | 'fade';

const PICTURES = 'app-photo-image, picture, .thumbnail, .device, header figure, figure.preview';
// Read as one block, even when they hold several elements
const TEXTS = 'h2, h3, p, dl, table, li, a, ul.badges, ul.links, ul.downloads, .links, figcaption';

const EASING = 'cubic-bezier(.2, 0, 0, 1)';
const MOTIONS: Record<Kind, { from: Keyframe; duration: number }> = {
  title: { from: { opacity: 0, transform: 'translateY(14px)' }, duration: 260 },
  text: { from: { opacity: 0, transform: 'translateY(8px)' }, duration: 220 },
  picture: { from: { opacity: 0, transform: 'scale(.975)' }, duration: 260 },
  fade: { from: { opacity: 0 }, duration: 180 },
};
/** The old title is gone by then, so that two titles never overlap */
const START = 120;
const STEP = 20;
const LAST_START = 230;

// The way out goes on in the same direction, shorter and quicker. It has to end with the
// old page, removed after 180ms: see router.animations.ts.
const OUT: Record<Kind, Keyframe> = {
  title: { opacity: 0, transform: 'translateY(-10px)' },
  text: { opacity: 0, transform: 'translateY(-6px)' },
  picture: { opacity: 0, transform: 'scale(.985)' },
  fade: { opacity: 0 },
};
const OUT_DURATION = 130;
const OUT_STEP = 6;
const OUT_LAST_START = 50;

/** The blocks of a page, each with its own way to appear. */
export function blocksOf(root: Element): { element: Element; kind: Kind }[] {
  return [...root.children].flatMap(element => {
    const kind = kindOf(element);
    return kind ? [{ element, kind }] : blocksOf(element);
  });
}

function kindOf(element: Element): Kind | null {
  if (element.matches('h1')) return 'title';
  if (element.matches(PICTURES)) return 'picture';
  if (element.matches('footer, nav')) return 'fade';
  if (element.querySelector(PICTURES)) return null;
  return element.matches(TEXTS) || !element.children.length ? 'text' : null;
}

/** Moves the visible blocks of the old page out and of the new page in, one after the other. */
@Injectable({ providedIn: 'root' })
export class PageMotion {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);

  private previous: Element | null = null;
  /** The photo clicked, or the one just left */
  private photo: { element: Element; address: string; box: DOMRect; image: string } | null = null;

  start() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) this.leave(event.url);
      // "read" comes last, once the photos are back at their scroll position
      if (event instanceof NavigationEnd) afterNextRender({ read: () => this.enter() }, { injector: this.injector });
    });
  }

  private leave(url: string) {
    const pages = this.document.querySelectorAll('main .wrapper');
    this.previous = pages[pages.length - 1] ?? null;
    this.photo = null;
    const current = this.router.url;
    const large = this.previous?.querySelector('figure > app-photo-image');
    const element = large ?? this.previous?.querySelector(`a[href=${JSON.stringify(url)}] app-photo-image`);
    const image = element?.querySelector('img');
    if (!element || !image || !this.isVisible(element)) return;
    this.photo = { element, address: large ? current : url, box: element.getBoundingClientRect(), image: image.complete ? image.currentSrc : '' };
  }

  private enter() {
    // No page before, or the same one with another photo
    const page = [...this.document.querySelectorAll('main .wrapper')].find(wrapper => wrapper !== this.previous);
    if (!page || !this.previous || this.document.defaultView!.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const travelling = this.photo && this.travel(page, this.photo);
    const blocks = this.visibleBlocks(page).filter(({ element }) => element !== travelling);
    const oldBlocks = this.visibleBlocks(this.previous);

    oldBlocks.forEach(({ element, kind }, index) => {
      // The travelling photo has already left its place
      const duration = travelling && element === this.photo?.element ? 0 : OUT_DURATION;
      const delay = duration && Math.min(index * OUT_STEP, OUT_LAST_START);
      element.animate([{}, OUT[kind]], { duration, delay, easing: 'ease-out', fill: 'forwards' });
    });
    blocks.forEach(({ element, kind }, index) => {
      const { from, duration } = MOTIONS[kind];
      element.animate([from, {}], { duration, easing: EASING, delay: Math.min(START + index * STEP, LAST_START), fill: 'backwards' });
    });
  }

  /** The same photo on both pages goes from one place to the other. */
  private travel(page: Element, { address, box, image }: NonNullable<typeof this.photo>) {
    const element =
      page.querySelector('figure > app-photo-image') ?? page.querySelector(`a[href=${JSON.stringify(address)}] app-photo-image`);
    if (!element || !this.isVisible(element)) return null;
    const target = element.getBoundingClientRect();
    // The copy already loaded, instead of the blurry version
    const img = element.querySelector('img');
    if (img && image) img.style.backgroundImage = `url("${image}")`;
    // Above the other photos on the way
    const item = element.closest<HTMLElement>('li, .photos a');
    item?.style.setProperty('z-index', '1');
    const move = `translate(${box.left - target.left}px, ${box.top - target.top}px) scale(${box.width / target.width})`;
    element.animate([{ transform: move, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], {
      duration: 300,
      easing: EASING,
    }).onfinish = () => item?.style.removeProperty('z-index');
    return element;
  }

  /** From top to bottom */
  private visibleBlocks(page: Element) {
    return blocksOf(page)
      .filter(({ element }) => this.isVisible(element))
      .map(block => ({ ...block, box: block.element.getBoundingClientRect() }))
      .sort((a, b) => a.box.top - b.box.top || a.box.left - b.box.left);
  }

  private isVisible(element: Element) {
    const { top, bottom, width, height } = element.getBoundingClientRect();
    return width > 0 && height > 0 && bottom > 0 && top < this.document.defaultView!.innerHeight;
  }
}
