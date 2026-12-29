import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PROJECTS } from '../shared/projects/projects.data';

@Component({
  selector: 'app-projects-page',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ProjectsPageComponent {
  readonly projects = PROJECTS;
}
