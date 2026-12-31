import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'route-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class FooterComponent {}
