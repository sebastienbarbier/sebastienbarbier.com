import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefclubComponent } from './chefclub.component';

import { AppModule } from '../../app.module';
import { ProjectsModule } from '../projects.module';

describe('ChefclubComponent', () => {
  let component: ChefclubComponent;
  let fixture: ComponentFixture<ChefclubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, ProjectsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChefclubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
