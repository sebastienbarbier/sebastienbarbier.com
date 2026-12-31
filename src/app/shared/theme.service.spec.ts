import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const root = document.documentElement;
  const button = document.createElement('button');
  const click = () => {
    const event = new MouseEvent('click', { detail: 1, clientX: 12, clientY: 34 });
    Object.defineProperty(event, 'currentTarget', { value: button });
    return event;
  };

  beforeEach(() => {
    localStorage.removeItem('theme');
    root.dataset['theme'] = 'dark';
  });

  afterEach(() => {
    localStorage.removeItem('theme');
    delete root.dataset['theme'];
  });

  it('starts with the theme set by the page', () => {
    expect(TestBed.inject(ThemeService).theme()).toBe('dark');
  });

  it('switches, remembers the choice, and opens from the click', async () => {
    const service = TestBed.inject(ThemeService);
    service.toggle(click());
    // The change can wait for the browser to take its picture of the page.
    await new Promise(resolve => setTimeout(resolve, 300));
    expect(service.theme()).toBe('light');
    expect(root.dataset['theme']).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
