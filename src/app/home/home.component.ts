import { afterRenderEffect, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { POSTS } from '../posts/posts.data';
import { PROJECTS } from '../shared/projects/projects.data';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class HomeComponent {
  readonly projects = PROJECTS;
  readonly posts = POSTS;

  // A short selection. The resume page has every position.
  readonly experience = [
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

  readonly contacts = [
    { label: 'Email', name: 'hello@sebastienbarbier.com', url: 'mailto:hello@sebastienbarbier.com' },
    { label: 'LinkedIn', name: 'sebbarbier', url: 'https://www.linkedin.com/in/sebbarbier/' },
    { label: 'X', name: 'SebBarbier', url: 'https://x.com/SebBarbier/' },
    { label: 'GitHub', name: 'sebastienbarbier', url: 'https://github.com/sebastienbarbier/' },
    { label: 'Instagram', name: 'sebastienbarbier', url: 'https://instagram.com/sebastienbarbier/' },
    { label: 'Stack Overflow', name: 'sebastienbarbier', url: 'https://stackoverflow.com/users/4762763/sebastienbarbier' },
    { label: 'Nomads', name: 'sebastienbarbier', url: 'https://nomads.com/@sebastienbarbier' },
    { label: 'Web3', name: 'sebastienbarbier.eth', url: 'https://app.ens.domains/name/sebastienbarbier.eth/details' },
  ];

  constructor() {
    // Links such as /#contact. The router only scrolls the window, and pages scroll
    // inside their wrapper.
    const page = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const fragment = toSignal(inject(ActivatedRoute).fragment);
    afterRenderEffect(() => {
      const id = fragment();
      if (id) page.querySelector(`[id="${CSS.escape(id)}"]`)?.scrollIntoView();
    });
  }
}
