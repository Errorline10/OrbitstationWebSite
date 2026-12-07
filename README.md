# OrbitStation website

This repository contains the static source for the OrbitStation LLC website. The redesigned site is based on the prior site at commit `ccb7935` and uses relative asset paths, so its root can be served directly by a static web host.

## Site files

- `index.html`, `styles.css`, `site.js`, and `original-product-copy.js` are the page source.
- `assets/` contains the logo, fonts, product photos, instructions, and other media used by the page.
- `Christmas_Countdown/` contains the original embedded countdown page.

The previous site remains available in Git history. The redesigned site's working source is also maintained in the OrbitStation LLC project under `projects/orbitstationLLC/website` in `atlantis-core`.

## Deployment

The public `www.orbitstation.com` site is served from `s3://www.orbitstation.com/` in AWS account `893741265401` (`us-east-1`) through CloudFront distribution `EHONWY03SI1IO`. The apex domain redirects to `www`. The `games/mineoremine/` folder in the same bucket serves a separately configured game site; website deployment must preserve it.

Use the `genesis-deployer` AWS profile. Stage only `index.html`, `site.js`, `styles.css`, `original-product-copy.js`, `assets/`, and `Christmas_Countdown/`. Sync the supporting files first **without `--delete`**, then upload `index.html` with `Content-Type: text/html` and `Cache-Control: no-cache,max-age=0`. Invalidate `/*` on distribution `EHONWY03SI1IO`, then verify `https://www.orbitstation.com/` and a product focus panel. Do not sync the repository's `.git` directory or this README to S3.

The redesigned site was first deployed from commit `37860db` on 2026-12-06 (America/New_York). CloudFront invalidation `I8W1NLEQG0NTXNESXK1QA54ACD` completed, and the `games/mineoremine/index.html` S3 object was unchanged.

The Mine-ore-Mine wood kit popup in the previous site contained Shut-the-Box copy. This version displays the Mine-ore-Mine game description for that kit while preserving the imported original popup text in `original-product-copy.js`.
