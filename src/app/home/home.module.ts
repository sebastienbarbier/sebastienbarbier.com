import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PhotoImageComponent } from '../photos/photo-image.component';
import { ClockComponent } from './clock.component';
import { HomeComponent } from './home.component';
import { HomeRoutingModule } from './home-routing.module';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    HomeComponent,
  ],
  imports: [
    ClockComponent,
    PhotoImageComponent,
    CommonModule,
    HomeRoutingModule,
    SharedModule,
  ]
})
export class HomeModule { }
