import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ResumePostComponent } from './resume-post.component';

@Component({ template: '' })
class NextPageComponent {}

describe('ResumePostComponent', () => {
  it('stops loading the article when the reader leaves', async () => {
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
    await harness.navigateByUrl('/posts/building-my-resume', ResumePostComponent);
    const request = http.expectOne('assets/posts/building-my-resume.md');

    await harness.navigateByUrl('/posts', NextPageComponent);

    expect(request.cancelled).toBe(true);
    http.verify();
  });
});
