import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClockComponent } from '../home/clock.component';
import { SharedModule } from '../shared/shared.module';

import { ContactComponent } from './contact.component';
import { ContactRoutingModule } from './contact-routing.module';


@NgModule({
  declarations: [
    ContactComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ClockComponent,
    ContactRoutingModule,
  ]
})
export class ContactModule { }
