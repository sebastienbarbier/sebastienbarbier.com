import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShelluiComponent } from './shellui.component';

import { AppModule } from '../../app.module';
import { ProjectsModule } from '../projects.module';

describe('ShelluiComponent', () => {
  let component: ShelluiComponent;
  let fixture: ComponentFixture<ShelluiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, ProjectsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShelluiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
