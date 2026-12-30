import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injectable, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { Photo } from './photo';
import { PhotoImageComponent } from './photo-image.component';
import photos from './photos.json';

/** Where the visitor was on the wall, to come back there from a photo. */
@Injectable({ providedIn: 'root' })
export class WallPosition {
  scrollTop = 0;
  /** The last photo seen, which can be another one than the photo opened */
  slug = '';
}

@Component({
  selector: 'app-photos',
  imports: [RouterLink, SharedModule, PhotoImageComponent],
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotosComponent {
  readonly photos: Photo[] = photos;
  readonly position = inject(WallPosition);
  private readonly wrapper = viewChild.required<ElementRef<HTMLElement>>('wrapper');

  constructor() {
    const previous = inject(Router).currentNavigation()?.previousNavigation?.finalUrl?.toString();
    if (previous?.startsWith('/photos/')) afterNextRender(() => this.comeBack());
  }

  /** Close to the real width: rows are about a third as high as the wall is wide. */
  sizes({ width, height }: Photo) {
    const ratio = width / height;
    return `(min-width: 1360px) ${Math.round(ratio * 390)}px, (min-width: 600px) ${Math.round(ratio * 30)}vw, ${Math.min(100, Math.round(ratio * 36))}vw`;
  }

  private comeBack() {
    const wrapper = this.wrapper().nativeElement;
    wrapper.scrollTop = this.position.scrollTop;
    const photo = wrapper.querySelector(`a[href="/photos/${this.position.slug}"]`);
    if (!photo) return;
    const { top, bottom } = photo.getBoundingClientRect();
    if (top < 0 || bottom > wrapper.clientHeight) photo.scrollIntoView({ block: 'center' });
  }
}
