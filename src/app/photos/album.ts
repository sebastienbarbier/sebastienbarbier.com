import { ActivatedRouteSnapshot, Route, UrlSegment } from '@angular/router';
import { Photo, photoUrl } from './photo';
import { PhotoComponent } from './photo.component';

/** Photos or screenshots seen one by one on the full screen. */
export interface Album {
  /** Of the page with all of them. Each one adds its own name to it. */
  address: string;
  /** The button leading back to this page */
  back: string;
  photos: Photo[];
  title(photo: Photo): string;
  description(photo: Photo): string;
}

/** The pages of an album. Any other address leads to "Page not found". */
export function albumRoute(album: Album, parent: string, state: string): Route {
  const find = (slug?: string | null) => album.photos.find(photo => photo.slug === slug);
  const from = (route: ActivatedRouteSnapshot) => find(route.paramMap.get('slug'))!;
  const depth = parent ? parent.split('/').length : 0;
  return {
    path: [parent, ':slug'].filter(Boolean).join('/'),
    canMatch: [(_: unknown, segments: UrlSegment[]) => !!find(segments[depth]?.path)],
    component: PhotoComponent,
    data: { state, album },
    resolve: {
      title: (route: ActivatedRouteSnapshot) => album.title(from(route)),
      description: (route: ActivatedRouteSnapshot) => album.description(from(route)),
      shareImage: (route: ActivatedRouteSnapshot) => {
        const photo = from(route);
        return photo.image?.replace('.webp', '.png') ?? photoUrl(photo, '1200.jpg');
      },
    },
  };
}
