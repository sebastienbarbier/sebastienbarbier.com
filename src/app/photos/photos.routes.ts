import { ActivatedRouteSnapshot, Routes, UrlSegment } from '@angular/router';
import { Photo, photoUrl } from './photo';
import { PhotoComponent } from './photo.component';
import { PhotosComponent } from './photos.component';
import photos from './photos.json';

const find = (slug: string | null): Photo => photos.find(photo => photo.slug === slug)!;
const from = (route: ActivatedRouteSnapshot) => find(route.paramMap.get('slug'));

export const photosRoutes: Routes = [
  {
    path: '',
    component: PhotosComponent,
    data: {
      title: 'Photos',
      description: 'Photos by Sébastien Barbier, from Thailand, Japan, New York, France, and more.',
      state: 'photos',
      shareImage: photoUrl(photos[0], '1200.jpg'),
    },
  },
  {
    // Any other address leads to "Page not found"
    path: ':slug',
    canMatch: [(_: unknown, segments: UrlSegment[]) => !!find(segments[0]?.path)],
    component: PhotoComponent,
    data: { state: 'photo' },
    resolve: {
      title: (route: ActivatedRouteSnapshot) => {
        const { title, files } = from(route);
        // Several photos can share a title
        return photos.filter(photo => photo.title === title).length > 1 ? `${title}, photo ${files[0]}` : title;
      },
      description: (route: ActivatedRouteSnapshot) => {
        const photo = from(route);
        return `${photo.alt} Photo by Sébastien Barbier${photo.place ? `, ${photo.place}` : ''}.`;
      },
      shareImage: (route: ActivatedRouteSnapshot) => photoUrl(from(route), '1200.jpg'),
    },
  },
];
