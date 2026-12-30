import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class HomeComponent {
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
