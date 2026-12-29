# Advertisement maintenance guide

## Current design

- The main advertisement is the fixed image `assets/uness-services-banner.png`.
- The image is displayed at its original 16:9 ratio without animation or visual modification.
- Transparent clickable areas are layered over the WhatsApp phone number and email address:
  - WhatsApp: `CONFIG.whatsappNumber`
  - Email: `CONFIG.email`
- The Instagram reel remains a separate card below the image. Its URL continues to come from `CONFIG.AD_VIDEO_URL` and opens directly in a new tab with one click.

## Main files

| File | Responsibility |
|---|---|
| `js/config.js` | Contact details, Instagram URL and advertisement enable/disable setting |
| `js/ad.js` | Mounts the static banner, contact hotspots and separate Instagram card |
| `css/unes-pages.css` | Banner sizing, hotspot positions, Instagram card and responsive styles |
| `assets/uness-services-banner.png` | Original 16:9 advertisement artwork |

## Safe editing rules

1. Keep the original banner artwork unchanged unless a replacement is explicitly requested.
2. If the image dimensions or contact-strip layout changes, recalibrate the two hotspot positions in `css/unes-pages.css`.
3. Keep WhatsApp and email destinations sourced from `js/config.js`; do not hard-code personal contact details in the markup.
4. Do not alter the Instagram URL or card behavior when changing the banner.
5. Keep changes scoped to the advertisement module and verify desktop and mobile layouts.
