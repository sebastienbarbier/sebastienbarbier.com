import { Component, OnInit, Attribute, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ProjectsComponent implements OnInit {

  // The Projects page shows one project per row, the home page both side by side
  readonly detailed: boolean;

  constructor(@Attribute('detailed') detailed: string | null) {
    this.detailed = detailed !== null;
  }

  ngOnInit() {
  }

}
