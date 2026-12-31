import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { ComeBackDirective } from './come-back.directive';
import { Photo } from './photo';
import { PhotoImageComponent } from './photo-image.component';
import photos from './photos.json';

@Component({
  selector: 'app-photos',
  imports: [RouterLink, SharedModule, ComeBackDirective, PhotoImageComponent],
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotosComponent {
  readonly photos: Photo[] = photos;

  /** Close to the real width: rows are about a third as high as the wall is wide. */
  sizes({ width, height }: Photo) {
    const ratio = width / height;
    return `(min-width: 1360px) ${Math.round(ratio * 390)}px, (min-width: 600px) ${Math.round(ratio * 30)}vw, ${Math.min(100, Math.round(ratio * 36))}vw`;
  }
}
