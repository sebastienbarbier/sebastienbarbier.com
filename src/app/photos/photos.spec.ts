import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppModule } from '../app.module';
import { PageNotFoundComponent } from '../page-not-found/page-not-found.component';
import type { Album } from './album';
import photos from './photos.json';
import { photosRoutes } from './photos.routes';

describe('Photos', () => {
  let harness: RouterTestingHarness;
  const page = () => harness.routeNativeElement!;
  const press = async (key: string) => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key }));
    await harness.fixture.whenStable();
    harness.detectChanges();
    return TestBed.inject(Router).url;
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideRouter([{ path: 'photos', children: photosRoutes }, { path: '**', component: PageNotFoundComponent }], withComponentInputBinding())],
    });
    harness = await RouterTestingHarness.create();
  });

  it('describes every photo, each with its own address', () => {
    expect(new Set(photos.map(photo => photo.slug)).size).toBe(photos.length);
    for (const photo of photos) {
      expect(photo.alt && photo.blur && photo.glow).withContext(photo.slug).toBeTruthy();
    }
  });

  it('does not tell when the photos were taken', () => {
    expect(JSON.stringify(photos)).not.toMatch(/"date"|20\d\d-\d\d/);
  });

  it('links to every photo from the wall', async () => {
    await harness.navigateByUrl('/photos');
    const links = [...page().querySelectorAll('.wall a')].map(link => link.getAttribute('href'));
    expect(links).toEqual(photos.map(photo => `/photos/${photo.slug}`));
  });

  it('moves between photos with the arrow keys, and back to the wall with Escape', async () => {
    await harness.navigateByUrl(`/photos/${photos[0].slug}`);
    expect(await press('ArrowLeft')).toBe(`/photos/${photos[0].slug}`);
    expect(await press('ArrowRight')).toBe(`/photos/${photos[1].slug}`);
    expect(page().querySelector('app-photo-image:last-of-type img')!.getAttribute('alt')).toBe(photos[1].alt);
    // The colors of both photos cross
    expect(page().querySelectorAll('.ambience div').length).toBe(2);
    expect(await press('Escape')).toBe('/photos');
  });

  it('leads to "Page not found" for an unknown photo', async () => {
    await harness.navigateByUrl('/photos/unknown', PageNotFoundComponent);
    expect(page().querySelector('app-photo')).toBeNull();
  });

  it('gives every photo its own title, without the internal number', () => {
    const route = photosRoutes.find(({ path }) => path === ':slug')!;
    const album = route.data!['album'] as Album;
    const titles = photos.map(photo => album.title(photo));
    expect(new Set(titles).size).toBe(photos.length);
    expect(titles.filter(title => /photo \d/.test(title))).toEqual([]);
    expect(album.title(photos.find(({ slug }) => slug === 'times-square')!)).toBe('Times Square, New York');
  });
});
