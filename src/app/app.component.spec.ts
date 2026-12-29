import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { appRoutes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('creates the application shell', () => {
    expect(TestBed.createComponent(AppComponent).componentInstance).toBeTruthy();
  });

  it('renders the route outlet', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('router-outlet')).not.toBeNull();
  });

  // Each page brings its own wordmark, so a new one could forget it.
  for (const path of appRoutes.filter(({ redirectTo }) => !redirectTo).map(({ path }) => path!).filter(path => path !== '**')) {
    it(`shows the wordmark once on /${path}`, async () => {
      const fixture = TestBed.createComponent(AppComponent);
      fixture.detectChanges();
      await TestBed.inject(Router).navigateByUrl(`/${path}`);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.wrapper > route-header a[href="/"]').length).toBe(1);
    });
  }
});
