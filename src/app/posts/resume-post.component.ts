import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostHeaderDirective } from './post-header';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-resume-post',
  imports: [RouterLink, SharedModule, PostHeaderDirective],
  templateUrl: './resume-post.component.html',
  styleUrl: './resume-post.component.scss',
})
export class ResumePostComponent {}