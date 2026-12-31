import { Routes } from '@angular/router';
import { albumRoute } from './album';
import { photoUrl } from './photo';
import { PhotosComponent } from './photos.component';
import photos from './photos.json';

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
  albumRoute({
    address: '/photos',
    back: 'All photos',
    photos,
    // Several photos can share a title
    title: ({ title, files }) => (photos.filter(photo => photo.title === title).length > 1 ? `${title}, photo ${files![0]}` : title),
    description: ({ alt, place }) => `${alt} Photo by Sébastien Barbier${place ? `, ${place}` : ''}.`,
  }, '', 'photo'),
];
