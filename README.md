# Entovaire website

A short one-page website in plain HTML, with no build step. Everything is in `index.html`.

## Before sharing it

Near the bottom of `index.html`, fill in `PHONE` and `EMAIL`. Blank ones stay hidden.

The contact form isn't connected to anything on Cloudflare yet, so messages won't send.

## Hosting

Hosted on Cloudflare Workers. `wrangler.jsonc` tells Cloudflare which files to publish, and `.assetsignore` lists the ones to leave out.

## Earlier versions

The version with the desk photo, cost calculator, video spaces, project example and questions is in the history at commit `c612547`.
