import { TestBed } from '@angular/core/testing';

import { ClockComponent, swissTime } from './clock.component';

describe('ClockComponent', () => {
  it('gives the Swiss time in winter and in summer', () => {
    expect(swissTime(new Date('2026-12-29T05:21:21Z'))).toBe('6:21:21');
    expect(swissTime(new Date('2026-07-01T16:05:09Z'))).toBe('18:05:09');
    expect(swissTime(new Date('2026-12-28T23:00:00Z'))).toBe('0:00:00');
  });

  it('moves on every second', () => {
    jasmine.clock().install();
    try {
      jasmine.clock().mockDate(new Date('2026-12-29T05:21:21.400Z'));
      const fixture = TestBed.createComponent(ClockComponent);
      const shown = () => {
        fixture.detectChanges();
        return fixture.nativeElement.querySelector('.time').textContent;
      };
      expect(shown()).toBe('6:21:21');
      jasmine.clock().tick(600);
      expect(shown()).toBe('6:21:22');
      jasmine.clock().tick(1000);
      expect(shown()).toBe('6:21:23');
    } finally {
      jasmine.clock().uninstall();
    }
  });
});
