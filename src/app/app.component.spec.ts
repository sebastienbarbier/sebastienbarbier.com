import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('creates the application shell', () => {
    expect(TestBed.createComponent(AppComponent).componentInstance).toBeTruthy();
  });

  it('renders the site navigation and the route outlet', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const shell: HTMLElement = fixture.nativeElement;
    expect(shell.querySelector('header a[href="/projects"]')).not.toBeNull();
    expect(shell.querySelector('router-outlet')).not.toBeNull();
  });

  it('links to Posts in the shared navigation', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('header nav a[href="/posts"]')?.textContent.trim()).toBe('Posts');
  });

  it('keeps the post logo hidden until the reader returns to the top', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/posts/building-my-resume');
    fixture.detectChanges();
    const shell: HTMLElement = fixture.nativeElement;
    const page = shell.querySelector<HTMLElement>('app-resume-post .wrapper')!;
    const logo = shell.querySelector('.logo')!;
    page.style.height = '200px';
    page.style.overflow = 'auto';
    for (const offset of [80, 35, 0]) {
      page.scrollTop = offset;
      page.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      expect(logo.classList.contains('hidden')).withContext(`offset ${offset}`).toBe(offset !== 0);
    }
  });
});
