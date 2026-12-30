import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import latestPhotos from '../photos/latest.json';
import { Photo } from '../photos/photo';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class HomeComponent implements OnDestroy {
  // The four latest, two by two: phones show two rows
  readonly photos: Photo[][] = [latestPhotos.slice(0, 2), latestPhotos.slice(2, 4)];

  // The photo hides an older one, shown after a second. As a clue, the cursor glitches
  // just before: a new one every 100ms.
  readonly kid = signal(false);
  readonly cursor = signal('');
  private readonly glitch = ['wait', 'crosshair', 'not-allowed', 'text', 'help', 'move'];
  private timers: ReturnType<typeof setTimeout>[] = [];

  onPhotoEnter(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    this.resetPhoto();
    this.timers = [
      ...this.glitch.map((cursor, i) => setTimeout(() => this.cursor.set(cursor), 400 + i * 100)),
      setTimeout(() => this.showKid(), 1000),
    ];
  }

  onPhotoLeave(event: PointerEvent) {
    if (event.pointerType !== 'touch') this.resetPhoto();
  }

  // Touch screens have no hover: a tap shows the older photo, another one hides it
  onPhotoTap(event: PointerEvent) {
    if (event.pointerType !== 'touch') return;
    const shown = this.kid();
    this.resetPhoto();
    if (!shown) this.timers = [setTimeout(() => this.showKid(), 1000)];
  }

  ngOnDestroy() {
    this.resetPhoto();
  }

  private showKid() {
    this.cursor.set('');
    this.kid.set(true);
  }

  private resetPhoto() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.cursor.set('');
    this.kid.set(false);
  }

  // A short selection. The resume page has every position.
  readonly experience = [
    {
      name: 'Shellui',
      date: 'Since 2026',
      summary: 'Solo maker. Designing and building an open-source platform for web apps, from the interface to the backend.',
    },
    {
      name: 'Unique AG',
      date: '2023 to 2025',
      summary: 'Staff Frontend Engineer. Led the frontend of an agentic AI chat platform used by financial services clients.',
    },
    {
      name: 'Private investor',
      date: '2021 to 2023',
      summary: 'Liquidity Provider in decentralized finance (DeFi), with my own capital. It fully funded my living costs for more than two years.',
    },
    {
      name: 'SAP',
      date: '2020 to 2021',
      summary: 'Associate Development Architect. Co-designed how third parties extend Field Service Management securely.',
    },
  ];
}
