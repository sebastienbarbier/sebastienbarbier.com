import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, NgZone, PLATFORM_ID, computed, inject, signal } from '@angular/core';

const SWISS_TIME = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Zurich',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

/** Time in Switzerland, wherever the visitor is: "6:21:21". */
export function swissTime(date: Date): string {
  return SWISS_TIME.format(date).replace(/^0/, '');
}

/**
 * Ends a sentence with the current Swiss time. Prerendered pages leave it out, since
 * their time would be the one of the build.
 */
@Component({
  selector: 'app-clock',
  template: `@if (time(); as now) {, where it’s currently <span class="visually-hidden">{{ minutes() }}</span><span class="time" aria-hidden="true">@for (character of characters(); track character.key) {<span>{{ character.value }}</span>}</span>}`,
  styles: `
    .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

    .time { font-variant-numeric: tabular-nums; white-space: nowrap; }

    /* Only the digits that change are new elements, so only they fade. */
    .time span { animation: tick .4s ease-out; }

    @keyframes tick {
      from { opacity: .5; }
    }

    @media (prefers-reduced-motion: reduce) {
      .time span { animation: none; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClockComponent {
  readonly time = signal('');
  // For screen readers, which do not need the seconds
  readonly minutes = computed(() => this.time().replace(/:\d\d$/, ''));
  // Counted from the end, so 9:59:59 to 10:00:00 keeps its places
  readonly characters = computed(() =>
    [...this.time()].map((value, index, all) => ({ value, key: `${all.length - index}${value}` })));

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const now = new Date();
      this.time.set(swissTime(now));
      // Wait for the next full second, so the clock never drifts
      timer = setTimeout(tick, 1000 - now.getMilliseconds());
    };
    inject(NgZone).runOutsideAngular(tick);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }
}
