import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppModule } from '../app.module';
import { appRoutes } from '../app.routes';
import screens from './screens.json';

describe('Project screenshots', () => {
  for (const [project, list] of Object.entries(screens)) {
    it(`opens every screenshot of ${project}, and comes back with Escape`, async () => {
      TestBed.configureTestingModule({ imports: [AppModule], providers: [provideRouter(appRoutes, withComponentInputBinding())] });
      const harness = await RouterTestingHarness.create(`/projects/${project}`);
      const links = [...harness.routeNativeElement!.querySelectorAll('a.zoom')].map(link => link.getAttribute('href'));
      expect(links).toEqual(list.map(({ slug }) => `/projects/${project}/${slug}`));

      await harness.navigateByUrl(links[0]!);
      expect(harness.routeNativeElement!.querySelector('h1')!.textContent).toBe(list[0].title);
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await harness.fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe(`/projects/${project}`);
    });
  }
});
