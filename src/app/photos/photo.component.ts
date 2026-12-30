import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { Photo } from './photo';
import { PhotoImageComponent } from './photo-image.component';
import { WallPosition } from './photos.component';
import photos from './photos.json';

@Component({
  selector: 'app-photo',
  imports: [RouterLink, SharedModule, PhotoImageComponent],
  templateUrl: './photo.component.html',
  styleUrl: './photo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:keydown)': 'onKey($event)' },
})
export class PhotoComponent {
  /** From the address */
  readonly slug = input.required<string>();

  private readonly photos: Photo[] = photos;
  private readonly index = computed(() => this.photos.findIndex(photo => photo.slug === this.slug()));
  readonly photo = computed(() => this.photos[this.index()]);
  readonly newer = computed<Photo | undefined>(() => this.photos[this.index() - 1]);
  readonly older = computed<Photo | undefined>(() => this.photos[this.index() + 1]);

  private readonly router = inject(Router);

  constructor() {
    const position = inject(WallPosition);
    effect(() => { position.slug = this.slug(); });
  }

  onKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape') this.router.navigate(['/photos']);
    const photo = event.key === 'ArrowLeft' ? this.newer() : event.key === 'ArrowRight' ? this.older() : undefined;
    // Replaces the address, so that "back" returns to the wall at once
    if (photo) this.router.navigate(['/photos', photo.slug], { replaceUrl: true });
  }
}
