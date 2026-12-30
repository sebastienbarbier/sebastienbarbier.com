import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  OnDestroy,
  OnInit,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { marked } from 'marked';
import { PostHeader, PostHeaderDirective } from './post-header';
import { POST_MARKDOWN_LOADER, PostDocument, parsePostMarkdown } from './post-markdown';
import { SharedModule } from '../shared/shared.module';

type TextColor = 'black' | 'white';

@Component({
  selector: 'app-resume-post',
  imports: [RouterLink, SharedModule, PostHeaderDirective],
  templateUrl: './resume-post.component.html',
  styleUrl: './resume-post.component.scss',
})
export class ResumePostComponent implements OnInit, OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly postHeader = inject(PostHeader);
  private readonly destroyRef = inject(DestroyRef);
  private readonly markdownLoader = inject(POST_MARKDOWN_LOADER, { optional: true });
  private readonly coverImage = viewChild<ElementRef<HTMLImageElement>>('coverImage');

  readonly post = signal<PostDocument | null>(null);
  readonly content = signal('');
  readonly titleColor = signal<TextColor | null>(null);

  constructor() {
    effect(() => {
      const image = this.coverImage()?.nativeElement;
      if (!image || !isPlatformBrowser(this.platformId)) return;
      if (image.complete && image.naturalWidth > 0) {
        this.readCoverColors(image);
        return;
      }
      const onLoad = () => this.readCoverColors(image);
      image.addEventListener('load', onLoad, { once: true });
      this.destroyRef.onDestroy(() => image.removeEventListener('load', onLoad));
    });
  }

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId) && this.markdownLoader) {
      const source = this.markdownLoader('building-my-resume');
      if (source) this.setPost(source);
      return;
    }
    if (!isPlatformBrowser(this.platformId)) return;
    this.http.get('assets/posts/building-my-resume.md', { responseType: 'text' })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: source => this.setPost(source),
        error: () => this.setPost('---\ntitle: Building my résumé\n---\n'),
      });
  }

  ngOnDestroy() {
    this.postHeader.textColor.set(null);
  }

  private setPost(source: string) {
    const post = parsePostMarkdown(source);
    this.post.set(post);
    this.content.set(marked.parse(post.body, { async: false }) as string);
    const coverColor = post.cover ? post.coverTextColor ?? null : null;
    this.titleColor.set(coverColor);
    this.postHeader.textColor.set(coverColor);
  }

  private readCoverColors(image: HTMLImageElement) {
    if (this.post()?.coverTextColor) return;
    const colors = detectCoverColors(image);
    if (!colors) return;
    this.postHeader.textColor.set(colors.header);
    this.titleColor.set(colors.title);
  }
}

/** Reads image luminance for the top header band and the lower-left title area. */
export function detectCoverColors(image: HTMLImageElement): { header: TextColor; title: TextColor } | null {
  try {
    const scale = Math.min(1, 160 / Math.max(image.naturalWidth, image.naturalHeight));
    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return null;
    context.drawImage(image, 0, 0, width, height);

    const average = (x: number, y: number, w: number, h: number) => {
      const pixels = context.getImageData(x, y, Math.max(1, w), Math.max(1, h)).data;
      let sum = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        sum += 0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2];
      }
      return sum / (pixels.length / 4);
    };

    const headerLuminance = average(0, 0, width, Math.round(height * 0.16));
    const titleLuminance = average(0, Math.round(height * 0.72), width, height - Math.round(height * 0.72));
    return {
      header: headerLuminance > 128 ? 'black' : 'white',
      title: titleLuminance > 128 ? 'black' : 'white',
    };
  } catch {
    return null;
  }
}
