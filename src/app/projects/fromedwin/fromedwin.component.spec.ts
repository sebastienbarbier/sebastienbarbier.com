import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FromedwinComponent } from './fromedwin.component';

import { AppModule } from '../../app.module';
import { ProjectsModule } from '../projects.module';

describe('FromedwinComponent', () => {
  let component: FromedwinComponent;
  let fixture: ComponentFixture<FromedwinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, ProjectsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FromedwinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
