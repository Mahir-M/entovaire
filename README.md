# Entovaire website

A one-page website in plain HTML, with no build step.

- `index.html`: the whole site
- `hero.jpg`: the photo at the top
- `hero-phone.jpg`: the same photo, cropped for phones and tablets

## Before going live

Near the bottom of `index.html`, fill in `PHONE`, `EMAIL` and `VIDEOS`. Blank ones stay hidden, and videos show "Demo video coming soon".

## Hosting

Hosted on Cloudflare Workers. `wrangler.jsonc` tells Cloudflare which files to publish, and `.assetsignore` lists the ones to leave out.

The contact form isn't connected to anything on Cloudflare yet, so messages won't send.
