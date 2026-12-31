import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, Injector } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

type Kind = 'title' | 'text' | 'picture' | 'fade';

const PICTURES = 'app-photo-image, picture, .thumbnail, .device, .shot, a.zoom, header figure, figure.preview';
// Read as one block, even when they hold several elements
const TEXTS = 'h2, h3, p, dl, table, li, a, ul.badges, ul.links, ul.downloads, .links, figcaption';

/** What travels between a page and the viewer: photos, and the screenshots of the projects */
const inLink = (address: string) => {
  const link = `a[href=${JSON.stringify(address)}]`;
  return `${link} app-photo-image, ${link}.zoom`;
};

/** Not the one of the other theme */
const isShown = (img: HTMLImageElement) => img.getClientRects().length > 0;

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
  if (element.matches('footer, nav, .ambience')) return 'fade';
  if (element.querySelector(PICTURES)) return null;
  return element.matches(TEXTS) || !element.children.length ? 'text' : null;
}

/** Moves the visible blocks of the old page out and of the new page in, one after the other. */
@Injectable({ providedIn: 'root' })
export class PageMotion {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);

  private current: Element | null = null;
  private previous: Element | null = null;
  /** On the screen before the navigation, even if already leaving */
  private oldPages = new Set<Element>();
  /** The photo clicked, or the one just left */
  private photo: { element: Element; address: string; box: DOMRect; image: HTMLImageElement | null } | null = null;

  start() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) this.leave(event.url);
      // "read" comes last, once the photos are back at their scroll position
      if (event instanceof NavigationEnd) afterNextRender({ read: () => this.enter() }, { injector: this.injector });
    });
  }

  private leave(url: string) {
    // The page before this one can still be leaving
    this.previous = this.current?.isConnected ? this.current : this.document.querySelector('main .wrapper');
    this.oldPages = new Set(this.document.querySelectorAll('main .wrapper'));
    this.photo = null;
    const current = this.router.url;
    const large = this.previous?.querySelector('figure > app-photo-image:last-of-type');
    const element = large ?? this.previous?.querySelector(inLink(url));
    if (!element || !this.isVisible(element)) return;
    const image = [...element.querySelectorAll('img')].find(img => img.complete && img.naturalWidth && isShown(img)) ?? null;
    this.photo = { element, address: large ? current : url, box: element.getBoundingClientRect(), image };
  }

  private enter() {
    // No page before, or the same one with another photo
    const page = [...this.document.querySelectorAll('main .wrapper')].find(wrapper => !this.oldPages.has(wrapper));
    if (page) this.current = page;
    if (!page || !this.previous || this.document.defaultView!.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Before the photo leaves the old page
    const oldBlocks = this.visibleBlocks(this.previous);
    const travel = this.photo && this.travel(page, this.photo);
    const travelling = travel?.element;
    const blocks = this.visibleBlocks(page).filter(({ element }) => !travelling || !(element.contains(travelling) || travelling.contains(element)));
    const animations = travel ? [travel.animation] : [];
    // The frame appears around its screenshot, instead of waiting empty
    const frame = travelling?.closest('.device, .shot');
    if (frame) {
      const empty = { backgroundColor: 'transparent', borderColor: 'transparent', boxShadow: 'none' };
      animations.push(frame.animate([empty, {}], { duration: 300, easing: 'ease-in' }));
    }

    oldBlocks.forEach(({ element, kind }, index) => {
      if (travelling?.contains(element)) return;
      // The travelling photo has already left its place
      const duration = travelling && element === this.photo?.element ? 0 : OUT_DURATION;
      const delay = duration && Math.min(index * OUT_STEP, OUT_LAST_START);
      animations.push(element.animate([{}, OUT[kind]], { duration, delay, easing: 'ease-out', fill: 'forwards' }));
    });
    blocks.forEach(({ element, kind }, index) => {
      const { from, duration } = MOTIONS[kind];
      const delay = Math.min(START + index * STEP, LAST_START);
      animations.push(element.animate([from, {}], { duration, easing: EASING, delay, fill: 'backwards' }));
    });
    this.playOnceDrawn(animations);
  }

  /**
   * The first image of a new page can take a while to draw, above all with many photos. The time
   * of the animations would run meanwhile, and they would be over before anyone sees them.
   */
  private playOnceDrawn(animations: Animation[]) {
    const view = this.document.defaultView!;
    animations.forEach(animation => animation.pause());
    view.requestAnimationFrame(() => view.requestAnimationFrame(() => animations.forEach(animation => animation.play())));
  }

  /** The same photo on both pages goes from one place to the other. */
  private travel(page: Element, { address, box, image }: NonNullable<typeof this.photo>) {
    const element =
      page.querySelector<HTMLElement>('figure > app-photo-image') ?? page.querySelector<HTMLElement>(inLink(address));
    if (!element || !this.isVisible(element)) return null;
    const target = element.getBoundingClientRect();
    const img = [...element.querySelectorAll('img')].find(isShown);
    // Above the other photos on the way
    const item = element.closest<HTMLElement>('li, .photos a, .device, .shot');
    item?.style.setProperty('z-index', '1');
    const move = `translate(${box.left - target.left}px, ${box.top - target.top}px) scale(${box.width / target.width})`;
    const animation = element.animate([{ transform: move, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], {
      duration: 300,
      easing: EASING,
    });
    animation.onfinish = () => item?.style.removeProperty('z-index');
    if (image) {
      // The picture of the old page is ready to draw: it covers the new one until that one is too
      image.setAttribute('aria-hidden', 'true');
      Object.assign(image.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
      element.style.position = 'relative';
      element.append(image);
      Promise.allSettled([img?.decode(), animation.finished]).then(() => image.remove());
    }
    return { element, animation };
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
