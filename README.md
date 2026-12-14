# Akhilesh & Ragendhu — Wedding Invitation

A responsive wedding invitation website for 27 January 2027, with an animated envelope opening, couple portrait, live countdown, family introductions, venue directions, and background music.

## Preview

Open `index.html` in a browser. No installation or build is required. Tap **Open invitation** to play the envelope animation and start the music. Use the floating music button to pause or resume playback.

## Files

- `index.html`: invitation content, venue links, and opening screen.
- `styles.css`: responsive layout, ivory/gold/maroon/green/brown palette, typography, and motion.
- `invitation.js`: opening sequence, countdown, music controls, scroll reveals, and progress indicator.
- `couple-color.png`: current couple portrait.
- `lotus-transparent.png` and `invitation.png`: decorative artwork.
- `aha-kalyanam.m4a`: music reused from the previous invitation.

The countdown targets **27 January 2027 at 9:40 AM IST**. Both Google Maps links use the supplied venue place IDs. Google Fonts loads Cormorant Garamond, Lora, and Manrope; system fallbacks are available offline. Reduced-motion preferences are supported.

## Publish

Upload this folder's contents to a static website host. Keep the assets alongside `index.html`; there is no server or environment configuration. Publishing to GitHub alone does not enable GitHub Pages.

## Verification

From the ChodhiQ workspace root:

```sh
node --check wedding-invitation/invitation.js
```
