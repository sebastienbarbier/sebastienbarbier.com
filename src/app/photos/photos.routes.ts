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
    title: ({ slug, title, place }) => {
      // Several photos can share a title: their addresses end with a number
      const number = photos.filter(photo => photo.title === title).length > 1 && slug.match(/-\d+$/)?.[0].slice(1);
      const name = number ? `${title} ${number}` : title;
      // The city, or the country when the title already has the city
      const words = title.split(' ');
      const where = place.split(', ').find(part => !words.includes(part.split(' ')[0]));
      return where ? `${name}, ${where}` : name;
    },
    description: ({ alt, place }) => {
      // Not twice on the photos of himself
      const author = alt.includes('Sébastien Barbier') ? '' : 'Photo by Sébastien Barbier';
      const end = [author, place].filter(Boolean).join(', ');
      return end ? `${alt} ${end}.` : alt;
    },
  }, '', 'photo'),
];
