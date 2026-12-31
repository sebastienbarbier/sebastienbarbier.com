import { ChangeDetectionStrategy, Component, inject, OnDestroy, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ContactComponent implements OnDestroy {
  readonly email = 'contact@sebastienbarbier.com';
  readonly copied = signal(false);

  readonly sections = [
    {
      title: 'Work',
      links: [
        {
          name: 'LinkedIn',
          handle: '@sebbarbier',
          url: 'https://www.linkedin.com/in/sebbarbier/',
          text: 'Where I stay connected with colleagues and peers. I don’t post often, but I always try to reply to messages.',
        },
        {
          name: 'GitHub',
          handle: '@sebastienbarbier',
          url: 'https://github.com/sebastienbarbier/',
          text: 'Most of my projects and experiments live here. Feel free to explore what I’ve been building lately.',
        },
        {
          name: 'X',
          handle: '@SebBarbier',
          url: 'https://x.com/SebBarbier/',
          text: 'I don’t post much, but I’m there every day to keep up with the latest in tech.',
        },
      ],
    },
    {
      title: 'Life',
      links: [
        {
          name: 'Instagram',
          handle: '@sebastienbarbier',
          url: 'https://instagram.com/sebastienbarbier/',
          text: 'I rarely post, but I have a soft spot for photography.',
        },
        {
          name: 'Nomads',
          handle: '@sebastienbarbier',
          url: 'https://nomads.com/@sebastienbarbier',
          text: 'I travel often and love meeting new people around the world. This helps me do just that.',
        },
      ],
    },
  ];

  private readonly clipboard = inject(DOCUMENT).defaultView?.navigator?.clipboard;
  private timer?: ReturnType<typeof setTimeout>;

  async copy() {
    try {
      await this.clipboard!.writeText(this.email);
    } catch {
      // Refused by the browser: the address is still there to select
      return;
    }
    this.copied.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copied.set(false), 2000);
  }

  ngOnDestroy() {
    clearTimeout(this.timer);
  }
}
