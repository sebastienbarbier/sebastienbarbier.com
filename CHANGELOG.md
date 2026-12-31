# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

<!---
## [Unreleased] - yyyy-mm-dd

### ✨ Feature – for new features
### 🛠 Improvements – for general improvements
### 🚨 Changed – for changes in existing functionality
### ⚠️ Deprecated – for soon-to-be removed features
### 📚 Documentation – for documentation update
### 🗑 Removed – for removed features
### 🐛 Bug Fixes – for any bug fixes
### 🔒 Security – in case of vulnerabilities
### 🏗 Chore – for tidying code

See for sample https://raw.githubusercontent.com/favoloso/conventional-changelog-emoji/master/CHANGELOG.md
-->

## [Unreleased]

### ✨ Feature

- Add a dark theme. It follows the system until the visitor picks one with the button next to the menu.
- Give each new selection of text the next of three colors, starting with gold.
- Add a Photos page, with a full-screen page in the colors of each photo, and the four latest at the end of the home page.
- Add a surprise on the home page photo.
- Open the screenshots of Shellui and Seven23 on the full screen, with the viewer of the photos.
- Show the screenshots of Shellui and Seven23 in dark colors with the dark theme.

### 🛠 Improvements

- Show a blurry inline SVG while photos and screenshots load, and keep the exact space of every image and logo so that pages do not move.
- Help image search find the portrait and the Times Square photo: full name in their descriptions, images in the sitemap, and structured data for the home page.

### 🐛 Bug Fixes

- Open the menu with the keyboard, and close it with Escape.
- Offer links to Home, Projects and Photos on the not-found page.
- Make the website links of the projects easier to read, and keep the project pages from scrolling sideways on small phones.
- Fix three names on the résumé: Magic Vision Lab, Devoxx and Brussels.

### 🔒 Security

- Resolve all known advisories in development dependencies, mostly by removing packages that were no longer used.

### 🚨 Changed

- Reserve all rights on the photos. Other content stays under Creative Commons, and the code under MIT.
- Animate the visible blocks of both pages, out and in, when changing page, and move an opened photo between the wall and its page.
- Give the titles of all pages the same place and style, and make the titles of the tabs clearer for search engines.
- Introduce Sébastien as a product engineer who builds with AI agents, on the home page and the résumé.
- Rework the home page: a photo, a short introduction with the time in Zürich, then projects and experience.
- Rework the contact page in the style of the home page, without Stack Overflow and Web3.
- Align the pages on eight columns, with the same maximum width. Pictures in articles now take all of it.
- Add Shellui to the work experience on the résumé, and links to the website, paper and video of the 2009 augmented reality internship.

### 🗑 Removed

- Remove the "We worked together" logos from the home and Projects pages.
- Remove FromEdwin, Chefclub and Notes by Firefox. Their addresses lead to the Projects page, which now shows only current projects, one per row.
- Hide the posts until the first article is ready.
- Remove unused code: images, styles, the Express server, and the Instagram and Nomads scripts.

## [2.8.0] - 2026-12-14

### 🛠 Improvements

- Reduce preloaded font size by 51% while keeping the existing typefaces and full-font fallback.
- Refresh the Shellui project description, screenshots, and search metadata.
- Refine the résumé's soft-skills examples to focus on ownership and pragmatism.

### 🐛 Bug Fixes

- Remove an invalid animation binding from the not-found page.

### 🔒 Security

- Resolve eight known advisories in development dependencies while preserving browser tests and coverage reporting.

### 🏗 Chore

- Update Angular to 22.3, pnpm to 12.29, and other dependencies to their latest compatible versions.
- Update the browser test setup for current Angular and Jasmine APIs.

## [2.7.3] - 2026-10-23

### 🛠 Improvements

- Move AI skills to first on resume relevant skills and add autonomous systems
- GraphQL added to resume skills

### 🏗 Chore

- Bump `@angular/router` to 22.2.1

## [2.7.2] - 2026-10-19

### 🐛 Bug Fixes

- Keep the home hero at full viewport height in Safari

## [2.7.1] - 2026-10-14

### 🐛 Bug Fixes

- Float the top nav and menu control over page content with a transparent header bar
- Left align the resume conferences list at natural width instead of stretching full width

## [2.7.0] - 2026-10-14

### 🛠 Improvements

- Align resume page and site copy with the current resume (SAP role, education, layout, and experience bullets)
- Reorder home and footer social links to LinkedIn, GitHub, X, Instagram
- Shorten the projects page subtitle to On the side
- Add prerendered `/404` route and GitHub Pages `404.html` for missing URLs
- Keep the site footer at the bottom on short pages

### 🚨 Changed

- Simplify the not-found page to a single title

### 🏗 Chore

- Bump `@angular/router` to 22.2.0, `@angular/ssr` to 22.1.7, and sharp to 0.35.5

## [2.6.1] - 2026-09-29

### 🛠 Improvements

- Reduce home page flash of unstyled content with critical shell CSS inlined in `index.html`, a build-time sync script, and Angular critical CSS inlining
- Restructure Person JSON-LD as an `@graph` linking Shellui, FromEdwin, and Seven23, with an unaccented primary name and `alternateName` for Sébastien Barbier
- Point FromEdwin project links to the GitHub organization instead of the retired site
- Update Seven23 project thumbnail corner radius and refresh layout preview images

### 🐛 Bug Fixes

- Fix footer "Get in touch" heading contrast on the dark background
- Set FromEdwin project dates to 2022-2024 on the projects list and project page
- Remove duplicate upcoming DjangoCon Europe 2026 entry from the resume conferences list

## [2.6.0] - 2026-08-23

### ✨ Feature

- Add Shellui to the projects list, ahead of Seven23, and move FromEdwin to the full projects page

### 🚨 Changed

- Rename Twitter to X
- Migrate from npm to pnpm
- Deploy to GitHub Pages only
- Generate `static.paths.txt` and `sitemap.xml` from Angular routes before prerender
- Rename the Works page to Projects (`/works` → `/projects`) and redirect the old URLs

### 🛠 Improvements

- Improve SEO by keeping prerendered HTML visible (remove noscript wrapper) and skipping first-load enter animations to avoid a hydrate flash
- Shorten meta descriptions and fix missing image alt attributes on work pages
- Add Open Graph and Twitter Card tags, per-page canonical URLs, and richer Person JSON-LD
- Strengthen the home page title for search click-through
- Add lastmod to the generated sitemap, update legal hosting to GitHub Pages, and use project images for work-page social previews
- Compress and resize large work screenshots, serve WebP via picture elements, and exclude unused full-resolution assets from the build
- Shrink the main JS bundle by lazy-loading Sentry, scoping markdown to the resume route, and dropping unused polyfills/deps (aos, web-animations-js, mapbox, katex)

### 🏗 Chore

- Upgrade Angular from 20 to 22 and bump remaining dependencies
- Replace deprecated TSLint with ESLint
- Remove deprecated Protractor, Codelyzer, and ecstatic packages

### 🗑 Removed

- Remove `@sebastienbarbier/design-system` and keep the theme locally in the site


## [2.5.2] - 2026-01-02

### 🛠 Improvements

- Add ZurichJS Conf 2026 (#120)

## [2.5.1] - 2026-01-01

### 🛠 Improvements

- Add DjangoCon 2026 (#118)

## [2.5.0] - 2025-11-16

### 🛠 Improvements

- Rename nomadlist social network to nomads (#114)
- Add Front conference 2026 (#115)
- Update resume (#117)

### 🔒 Security

- Update dependencies (#107)

## [2.4.1] - 2024-12-07

### 🛠 Improvements

- Add missing link to sitemap (#110)
- Fix wrong description on Notes by Firefox (#111)
- Fix minor typos (#112)

## [2.4.0] - 2024-06-17

### 🛠 Improvements

- Use @sebastienbarbier/design-system package for defining theming (#105)
- Add DjangoCon 2024 in conferences list (#104)

### 🐛 Bug Fixes

- Remove temporary fix for Firefox variable font bug (#97)

## [2.4.0] - 2024-06-17

### 🛠 Improvements

- Use @sebastienbarbier/design-system package for defining theming (#105)
- Add DjangoCon 2024 in conferences list (#104)

### 🐛 Bug Fixes

- Remove temporary fix for Firefox variable font bug (#97)

## [2.3.0] - 2024-04-20

### 🛠 Improvements

- Update resume with latest position at Unique (#102)

### 🔒 Security

- Security update (#92)

## [2.2.2] - 2023-10-03

### 🐛 Bug Fixes

- Fix wrong description within resume (#94)
- Fix wrong spacing on homepage in Chrome (#95)
- Fix wrong font on Firefox (#96)

## [2.2.1] - 2023-09-27

### 🛠 Improvements

- Add contrast to resume graph to be more visible (#87)
- Improve descrition text for resume experiences (#88)
- Improve skill section with more precise terms (#89)

## [2.2.0] - 2023-09-15

### 🛠 Improvements

- Update seven23's presentation (#77)
- Update fromEdwin's presentation (#78)
- Add version number in app (#80)
- Add radar graph for resume to introduice skills (#83)
- Update projects with better screens (#84)

## [2.1.0] - 2023-06-16

### 🛠 Improvements

- Fix typos (#68)
- Improve performance based on lighthouse reports (#69)
- Improve SEO (#71)
- Update dependencies (#74)
- Update resume (#75)
- Print of webpage cut content (#76)

### 🔒 Security

- Bump engine.io and socket.io (#70)

## [2.0.3] - 2023-04-12

### 🛠 Improvements

- Improve responsiveness and styling (#66)
- Minor changes in footer (#65)

### 🔒 Security

- Security update (#64)

## [2.0.2] - 2023-04-03

### 🛠 Improvements

- Add current position in resume (#--)

### 🔒 Security

- Security update (#--)

## [2.0.1] - 2023-02-26

### ✨ Feature

- Add missing sitemap link to robots.txt (#56)
- Improve SEO (#59)

### 🐛 Bug Fixes

- Fix header alignment with text on mobile (#57)

### 🏗 Chore

- Remove duplicated code with different styling (#58)

## [2.0.0] - 2023-02-20

### ✨ Feature

- New design layout

## [1.1.0] - 2022-09-014

### ✨ Feature

- Add resume page

## [1.0.0] - 2021-08-03

### ✨ Feature

- Initial commit
