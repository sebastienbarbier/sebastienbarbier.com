import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';

import { HomeComponent } from './home.component';

import { AppModule } from '../app.module';
import { appRoutes } from '../app.routes';
import { POSTS } from '../posts/posts.data';
import { PROJECTS } from '../shared/projects/projects.data';
import { HomeModule } from './home.module';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, HomeModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  // The site has no menu: the home page is the way to every page.
  it('links to every page', () => {
    const pages = [
      ...appRoutes.filter(({ redirectTo }) => !redirectTo).map(({ path }) => path!).filter(path => !['', '404', '**'].includes(path)),
      ...PROJECTS.map(({ slug }) => `projects/${slug}`),
      ...POSTS.map(({ slug }) => `posts/${slug}`),
    ];
    for (const page of pages) {
      expect(fixture.nativeElement.querySelector(`a[href="/${page}"]`)).withContext(page).not.toBeNull();
    }
  });

  it('scrolls to the section named in the address', async () => {
    const harness = await RouterTestingHarness.create('/#contact');
    const page = harness.routeNativeElement!.querySelector<HTMLElement>('.wrapper')!;
    await harness.fixture.whenStable();
    expect(page.scrollTop).withContext('not at the top').toBeGreaterThan(0);
  });
});
