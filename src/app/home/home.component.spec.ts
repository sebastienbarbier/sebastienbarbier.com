import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

import { AppModule } from '../app.module';
import { HomeModule } from './home.module';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, HomeModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('leads to the main pages', () => {
    for (const page of ['projects', 'projects/shellui', 'projects/seven23', 'resume', 'posts', 'contact']) {
      expect(fixture.nativeElement.querySelector(`a[href="/${page}"]`)).withContext(page).not.toBeNull();
    }
  });
});
