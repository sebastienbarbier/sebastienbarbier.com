import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostHeaderDirective } from './post-header';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-posts',
  imports: [RouterLink, SharedModule, PostHeaderDirective],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent {}