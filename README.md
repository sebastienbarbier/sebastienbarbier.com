# sebastienbarbier.com

[![Build action badge](https://github.com/sebastienbarbier/sebastienbarbier.com/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/sebastienbarbier/sebastienbarbier.com/actions/) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/sebastienbarbier/sebastienbarbier.com/blob/main/LICENCE)

This repository hosts my personal website, [sebastienbarbier.com](https://sebastienbarbier.com).

It is powered by [angular framework](https://angular.io), and published with [angular universal](https://github.com/angular/universal) for server rendering.

## Install

```
git clone git@github.com:sebastienbarbier/sebastienbarbier.com.git
cd sebastienbarbier.com
pnpm install
```

## Serve locally

```
pnpm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Build

Default build generates `static.paths.txt` and `static/sitemap.xml` from Angular routes, then prerenders every page for SEO.

```
pnpm run build
```

## Deploy to production

Push to `main`. GitHub Actions prerenders the site and publishes it to GitHub Pages at [sebastienbarbier.com](https://sebastienbarbier.com).

## Licence

The code is under the [MIT Licence](https://opensource.org/licenses/MIT), please feel free to share, copy, and republish it for your own use.

The photos in `src/assets/photos` are not part of it: © Sébastien Barbier, all rights reserved.
