# OrbitStation website

This repository contains the static source for the OrbitStation LLC website. The redesigned site is based on the prior site at commit `ccb7935` and uses relative asset paths, so its root can be served directly by a static web host.

## Site files

- `index.html`, `styles.css`, `site.js`, and `original-product-copy.js` are the page source.
- `assets/` contains the logo, fonts, product photos, instructions, and other media used by the page.
- `Christmas_Countdown/` contains the original embedded countdown page.

The previous site remains available in Git history. The redesigned site's working source is also maintained in the OrbitStation LLC project under `projects/orbitstationLLC/website` in `atlantis-core`.

## Deployment

The public site is hosted in AWS. Confirm the serving bucket, any CloudFront distribution, and the current deployment method before syncing files. The repository alone does not include an automatic deployment workflow.

The Mine-ore-Mine wood kit popup in the previous site contained Shut-the-Box copy. This version displays the Mine-ore-Mine game description for that kit while preserving the imported original popup text in `original-product-copy.js`.
