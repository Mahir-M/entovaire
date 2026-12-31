# CalmerWeek website

A short website in plain HTML, with no build step.

- `index.html` is the home page.
- `demo.html` is the Demo page in the menu.
- `site.css` holds the colours and the parts both pages share. Change a colour there and both pages follow.
- `dentist-demo.mp4` is the video on it, and `dentist-demo.jpg` is the still picture shown before it plays.

To change the video, replace `dentist-demo.mp4` and keep the name. If the words in the video change, update the written call in `demo.html` too.

## Before sharing it

Near the bottom of `index.html`, fill in `PHONE` and `EMAIL`. Blank ones stay hidden.

To switch on online booking, put the public booking page's link in `BOOKING_LINK`, just below them. While it's blank, the page says booking isn't open. The site promises a 20-minute chat, so the booking should be 20 minutes too.

The contact form isn't connected to anything on Cloudflare yet, so it's hidden and the page says booking isn't open. Once it's connected, change `FORM_READY` to `true`.

## Hosting

Hosted on Cloudflare Workers. `wrangler.jsonc` tells Cloudflare which files to publish, and `.assetsignore` lists the ones to leave out.

`worker.js` only handles the video, so it plays on iPhones and people can skip through it.

## Earlier versions

The black and orange version, live until 31 December 2026, is in the history at commit `fa6f786`.

The version with the desk photo, video spaces, project example and questions is in the history at commit `c612547`.

## Changing the name

Find and replace "CalmerWeek" in `index.html` and `demo.html`. The demo video also shows the name at the end. The peach slash is separate from the name, so it stays the same.

`wrangler.jsonc` still says `entovaire` because that's the name of the existing Cloudflare project. Change it only if the project is renamed there as well.
