import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ResumePostComponent } from './posts/resume-post.component';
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

  it('opens the menu with a button, and closes it with Escape', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const shell: HTMLElement = fixture.nativeElement;
    const button = shell.querySelector<HTMLButtonElement>('button.menu')!;
    expect(getComputedStyle(shell.querySelector('nav')!).visibility).toBe('hidden');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(shell.querySelector('main')!.hasAttribute('inert')).toBeTrue();
    expect(getComputedStyle(shell.querySelector('nav')!).visibility).toBe('visible');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(shell.querySelector('main')!.hasAttribute('inert')).toBeFalse();
  });

  it('does not link to the posts while they are hidden', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a[href^="/posts"]')).toBeNull();
  });

  it('keeps the post logo hidden until the reader returns to the top', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    // Not in the routes of the site while the posts are hidden
    router.resetConfig([{ path: 'posts/building-my-resume', component: ResumePostComponent }]);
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
