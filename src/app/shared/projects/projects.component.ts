import { Component, OnInit, Attribute, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ProjectsComponent implements OnInit {

  quinconce: Boolean;
  // Only the pictures, each one a link to its project
  thumbnails: Boolean;

  constructor(@Attribute('quinconce') public q: string, @Attribute('thumbnails') t: string) {
    this.quinconce = q == '' ? true : false;
    this.thumbnails = t === '';
  }

  ngOnInit() {
  }

}
