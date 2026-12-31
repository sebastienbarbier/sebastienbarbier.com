import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-shellui',
  templateUrl: './shellui.component.html',
  styleUrls: ['./shellui.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ShelluiComponent {}
