import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { ThemeService } from './theme.service';

/** The wordmark, which leads home, and the theme button. First element of every page. */
@Component({
  selector: 'route-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class HeaderComponent {
  /** For a dark cover behind it. */
  @Input() white = false;

  readonly themes = inject(ThemeService);
}
