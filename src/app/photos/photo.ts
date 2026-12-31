/** An entry of photos.json, written by scripts/generate-photos.js. */
export interface Photo {
  files: string[];
  slug: string;
  title: string;
  place: string;
  alt: string;
  width: number;
  height: number;
  /** Tiny blurry version, shown until the photo arrives */
  blur: string;
  /** The same with stronger colors, for the background of its page */
  glow: string;
}

const WIDTHS = [480, 960, 1600, 2400];

export const photoUrl = (photo: Photo, suffix: string) => `/assets/photos/${photo.slug}-${suffix}`;
export const photoSrcset = (photo: Photo) =>
  WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < photo.width).map(width => `${photoUrl(photo, `${width}.webp`)} ${Math.min(width, photo.width)}w`).join(', ');
