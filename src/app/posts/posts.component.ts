import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { POSTS } from './posts.data';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-posts',
  imports: [RouterLink, SharedModule],
  templateUrl: './posts.component.html',
})
export class PostsComponent {
  readonly posts = POSTS;
}
