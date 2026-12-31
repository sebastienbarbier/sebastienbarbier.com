import { ChangeDetectionStrategy, Component, computed, effect, inject, input, linkedSignal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Photo, photoSrcset } from './photo';
import { PhotoImageComponent } from './photo-image.component';
import { ThemeService } from '../shared/theme.service';
import type { Album } from './album';

@Component({
  selector: 'app-photo',
  imports: [RouterLink, PhotoImageComponent],
  templateUrl: './photo.component.html',
  styleUrl: './photo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:keydown)': 'onKey($event)' },
})
export class PhotoComponent {
  /** From the address */
  readonly slug = input.required<string>();

  /** From the route */
  readonly album = input.required<Album>();

  private readonly photos = computed(() => this.album().photos);
  private readonly index = computed(() => this.photos().findIndex(photo => photo.slug === this.slug()));
  readonly photo = computed(() => this.photos()[this.index()]);
  readonly newer = computed<Photo | undefined>(() => this.photos()[this.index() - 1]);
  readonly older = computed<Photo | undefined>(() => this.photos()[this.index() + 1]);

  /** The previous photo and this one */
  readonly stack = linkedSignal<Photo, Photo[]>({
    source: this.photo,
    computation: (photo, previous) => (previous ? [previous.source, photo] : [photo]),
  });
  readonly forward = computed(() => this.photos().indexOf(this.stack()[0]) < this.index());
  /** Kept, so that the browser does not forget them */
  private preloaded: HTMLImageElement[] = [];

  private readonly router = inject(Router);
  private readonly themes = inject(ThemeService);

  constructor() {
    if (isPlatformBrowser(inject(PLATFORM_ID))) effect(() => { this.preload(this.photo(), this.older(), this.newer()); });
  }

  /** The width given in photo.component.scss */
  sizes({ width, height }: Photo) {
    return `min(96vw, calc((100vh - 172px) * ${(width / height).toFixed(3)}))`;
  }

  /** The photos next to this one, once it is there, for a smooth change. */
  private async preload(current: Photo, ...others: (Photo | undefined)[]) {
    const load = (photo: Photo, priority: 'auto' | 'low') => {
      const image = new Image();
      image.fetchPriority = priority;
      image.sizes = this.sizes(photo);
      image.srcset = photoSrcset(photo, this.themes.theme() === 'dark');
      return image;
    };
    // Without it the page works the same
    await load(current, 'auto').decode().catch(() => {});
    if (this.photo() !== current) return;
    this.preloaded = others.filter(photo => !!photo).map(photo => load(photo, 'low'));
    this.preloaded.forEach(image => image.decode().catch(() => {}));
  }

  onKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape') this.router.navigate([this.album().address]);
    const photo = event.key === 'ArrowLeft' ? this.newer() : event.key === 'ArrowRight' ? this.older() : undefined;
    // Replaces the address, so that "back" returns to the wall at once
    if (photo) this.router.navigate([this.album().address, photo.slug], { replaceUrl: true });
  }
}
