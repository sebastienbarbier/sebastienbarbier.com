import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactComponent } from './contact.component';

import { AppModule } from '../app.module';
import { ContactModule } from './contact.module';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, ContactModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('copies the email address, and says so', async () => {
    const copy = spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.email button');
    button.click();
    await new Promise(resolve => setTimeout(resolve));
    fixture.detectChanges();
    expect(copy).toHaveBeenCalledOnceWith('contact@sebastienbarbier.com');
    expect(button.textContent!.trim()).toBe('Copied');
  });
});
