import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

import { AppModule } from '../app.module';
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

  describe('hidden photo', () => {
    let figure: HTMLElement;
    const send = (type: string, pointerType: string) => figure.dispatchEvent(new PointerEvent(type, { pointerType }));
    const after = (ms: number) => {
      jasmine.clock().tick(ms);
      fixture.detectChanges();
      return figure.className.replace(/ng-\S+/g, '').trim();
    };

    beforeEach(() => {
      jasmine.clock().install();
      figure = fixture.nativeElement.querySelector('header figure');
    });
    afterEach(() => jasmine.clock().uninstall());

    it('glitches the cursor, then shows the photo, while the mouse stays', () => {
      send('pointerenter', 'mouse');
      expect(after(350)).toBe('');
      const cursors = [100, 100, 100, 100, 100, 100].map(ms => {
        expect(after(ms)).toBe('');
        return figure.style.cursor;
      });
      expect(cursors).toEqual(['wait', 'crosshair', 'not-allowed', 'text', 'help', 'move']);
      expect(after(100)).toBe('kid');
      expect(figure.style.cursor).toBe('');
      send('pointerleave', 'mouse');
      expect(after(0)).toBe('');
    });

    it('stays hidden when the mouse only passes over', () => {
      send('pointerenter', 'mouse');
      after(600);
      send('pointerleave', 'mouse');
      expect(after(2000)).toBe('');
      expect(figure.style.cursor).toBe('');
    });

    it('switches with a tap on touch screens', () => {
      send('pointerup', 'touch');
      expect(after(1000)).toBe('kid');
      send('pointerup', 'touch');
      expect(after(1000)).toBe('');
    });
  });

  it('leads to the main pages', () => {
    for (const page of ['projects', 'projects/shellui', 'projects/seven23', 'resume', 'photos', 'contact']) {
      expect(fixture.nativeElement.querySelector(`a[href="/${page}"]`)).withContext(page).not.toBeNull();
    }
  });
});
