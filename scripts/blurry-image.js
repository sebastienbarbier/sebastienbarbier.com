const sharp = require('sharp');

// Cells on the longest side of the picture
const CELLS = 8;
// Past the edges, so that the blur does not fade there
const BLEED = 2;

/** A tiny blurry version of a picture, as a CSS image. */
async function blurryImage(input, { width, height }) {
  const scale = CELLS / Math.max(width, height);
  const columns = Math.max(1, Math.round(width * scale));
  const rows = Math.max(1, Math.round(height * scale));
  const pixels = await sharp(input)
    .flatten()
    .resize(columns, rows, { fit: 'fill', kernel: 'cubic' })
    .toColourspace('srgb')
    .raw()
    .toBuffer();

  // Neighbors of the same color share one rectangle, and rectangles of the same color one path
  const color = (x, y) =>
    [0, 1, 2].map((c) => Math.round(pixels[(y * columns + x) * 3 + c] / 17).toString(16)).join('');
  const shapes = new Map();
  for (let y = 0; y < rows; y++) {
    for (let x = 0, end; x < columns; x = end) {
      const fill = color(x, y);
      end = x + 1;
      while (end < columns && color(end, y) === fill) end++;
      const left = x === 0 ? -BLEED : x;
      const right = end === columns ? columns + BLEED : end;
      const top = y === 0 ? -BLEED : y;
      const bottom = y === rows - 1 ? rows + BLEED : y + 1;
      shapes.set(fill, `${shapes.get(fill) || ''}M${left} ${top}H${right}V${bottom}H${left}z`);
    }
  }

  const paths = [...shapes].map(([fill, d]) => `<path fill='#${fill}' d='${d}'/>`).join('');
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${columns} ${rows}' preserveAspectRatio='none'>` +
    `<filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='.6'/></filter>` +
    `<g filter='url(#b)'>${paths}</g></svg>`;
  const encoded = svg.replace(/[%#<>]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  return `url("data:image/svg+xml,${encoded}")`;
}

/**
 * Tiny pictures of a photo, already blurred, to stretch over any size. For the Photos pages,
 * which show many at once or one on the full screen: Safari stops for a few tenths of a second
 * to draw the filter of the SVG above at these sizes, long enough to miss an animation.
 */
async function tinyImages(input, { width, height }) {
  const encode = async (cells, blur, colors) => {
    const scale = cells / Math.max(width, height);
    const small = await sharp(input)
      .flatten()
      .resize(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)), { fit: 'fill' })
      .png()
      .toBuffer();
    const data = await sharp(small).blur(blur).modulate(colors).webp({ quality: 60 }).toBuffer();
    return `url("data:image/webp;base64,${data.toString('base64')}")`;
  };
  return {
    // Shown until the photo arrives
    blur: await encode(24, 1.3, {}),
    // Behind the photo on its page: stronger colors, since it is almost transparent there
    glow: await encode(16, 1.8, { saturation: 2, brightness: 1.5 }),
  };
}

module.exports = { blurryImage, tinyImages };
