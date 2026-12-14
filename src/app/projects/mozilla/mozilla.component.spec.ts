import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MozillaComponent } from './mozilla.component';

import { AppModule } from '../../app.module';
import { ProjectsModule } from '../projects.module';

describe('MozillaComponent', () => {
  let component: MozillaComponent;
  let fixture: ComponentFixture<MozillaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, ProjectsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MozillaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
