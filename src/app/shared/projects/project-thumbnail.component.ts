import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/** The picture of a project, on a plain background. */
@Component({
  selector: 'app-project-thumbnail',
  templateUrl: './project-thumbnail.component.html',
  styleUrls: ['./project-thumbnail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ProjectThumbnailComponent {
  @Input({ required: true }) slug!: string;
}
