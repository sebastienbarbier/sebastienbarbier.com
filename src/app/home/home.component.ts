import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class HomeComponent {
  readonly projects = [
    {
      name: 'Shellui',
      date: 'Since 2026',
      link: '/projects/shellui',
      summary: 'An open-source platform with shared navigation, sign-in, administration, and storage for your web apps.',
    },
    {
      name: 'Seven23',
      date: 'Since 2011',
      link: '/projects/seven23',
      summary: 'An open-source, end-to-end encrypted budget app to track personal expenses.',
    },
    {
      name: 'FromEdwin',
      date: '2022 to 2024',
      link: '/projects/fromedwin',
      summary: 'An opinionated, no-code monitoring tool for web projects.',
    },
  ];

  // A short selection. The resume page has every position.
  readonly experience = [
    {
      name: 'Unique AG',
      date: '2023 to 2025',
      summary: 'Staff Frontend Engineer. Led the frontend of an agentic AI chat platform used by financial services clients.',
    },
    {
      name: 'SAP',
      date: '2020 to 2021',
      summary: 'Associate Development Architect. Co-designed how third parties extend Field Service Management securely.',
    },
    {
      name: 'Freelance',
      date: '2016 to 2020',
      summary: 'Web consultant and developer for clients including Mozilla, Chefclub, and Mila AG.',
    },
    {
      name: 'Fluance AG',
      date: '2014 to 2016',
      summary: 'Front-end Developer and Technical Lead on a cross-platform interface for patient data.',
    },
  ];
}
