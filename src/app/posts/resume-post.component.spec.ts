import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PostHeader } from './post-header';
import { ResumePostComponent } from './resume-post.component';

@Component({ template: '' })
class NextPageComponent {}

describe('ResumePostComponent', () => {
  it('does not change the shared header tone when Markdown arrives after navigation away', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'posts/building-my-resume', component: ResumePostComponent },
          { path: 'posts', component: NextPageComponent },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    const harness = await RouterTestingHarness.create();
    const http = TestBed.inject(HttpTestingController);
    const header = TestBed.inject(PostHeader);
    await harness.navigateByUrl('/posts/building-my-resume', ResumePostComponent);
    const request = http.expectOne('assets/posts/building-my-resume.md');

    await harness.navigateByUrl('/posts', NextPageComponent);
    // A cancelled request cannot deliver a response; otherwise simulate a late one.
    if (!request.cancelled) {
      request.flush('---\ncover: cover.jpg\ncoverTextColor: white\n---\n');
    }

    expect(header.textColor()).toBeNull();
    http.verify();
  });
});
