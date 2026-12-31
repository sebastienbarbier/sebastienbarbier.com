import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Photo, photoSrcset, photoUrl } from './photo';

/** A photo filling its parent, over its own blurry version while it loads. */
@Component({
  selector: 'app-photo-image',
  template: `
    <!-- Safari starts loading as soon as it reads an address, so the addresses come last -->
    <img [class.for-light]="photo().dark" [attr.loading]="eager() && !photo().dark ? null : 'lazy'"
      [attr.fetchpriority]="eager() ? 'high' : null" [attr.decoding]="eager() ? 'sync' : null"
      [attr.width]="photo().width" [attr.height]="photo().height" [alt]="photo().alt"
      [style.background-image]="photo().blur" [attr.sizes]="sizes()" [attr.srcset]="srcset()" [attr.src]="src()" />
    @if (photo().dark; as dark) {
      <img class="for-dark" loading="lazy" [attr.fetchpriority]="eager() ? 'high' : null" [attr.decoding]="eager() ? 'sync' : null"
        [attr.width]="photo().width" [attr.height]="photo().height" [alt]="photo().alt"
        [style.background-image]="dark.blur" [attr.src]="dark.image" />
    }
  `,
  styles: `
    :host { display: block; height: 100%; }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 3px;
      background-size: 100% 100%;
      /* Firefox writes the alternative text over the image while it loads */
      color: transparent;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoImageComponent {
  readonly photo = input.required<Photo>();
  readonly sizes = input.required<string>();
  readonly eager = input(false);

  readonly src = computed(() => this.photo().image ?? photoUrl(this.photo(), '960.webp'));
  readonly srcset = computed(() => photoSrcset(this.photo()));
}
