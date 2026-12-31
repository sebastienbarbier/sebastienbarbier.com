import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectsPageComponent } from './projects.component';

import { AppModule } from '../app.module';
import { ProjectsModule } from './projects.module';

describe('ProjectsPageComponent', () => {
  let component: ProjectsPageComponent;
  let fixture: ComponentFixture<ProjectsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, ProjectsModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows only the current projects', () => {
    const links = [...fixture.nativeElement.querySelectorAll('app-projects a[href^="/projects/"]')].map(a => a.getAttribute('href'));
    expect(links).toEqual(['/projects/shellui', '/projects/seven23']);
  });
});
