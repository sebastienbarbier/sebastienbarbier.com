import { TestBed } from '@angular/core/testing';

import { ProjectThumbnailComponent } from './project-thumbnail.component';
import { PROJECTS } from './projects.data';

describe('ProjectThumbnailComponent', () => {
  for (const { slug } of PROJECTS) {
    it(`has a picture for ${slug}`, () => {
      TestBed.configureTestingModule({ declarations: [ProjectThumbnailComponent] });
      const fixture = TestBed.createComponent(ProjectThumbnailComponent);
      fixture.componentRef.setInput('slug', slug);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('picture img')).not.toBeNull();
    });
  }
});
