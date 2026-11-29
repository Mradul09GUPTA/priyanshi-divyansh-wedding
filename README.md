# Priyanshi & Divyansh: Wedding Invitation

React + TypeScript + Tailwind CSS + Framer Motion + Lucide.

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build in /dist (upload this folder to any static host)
```

## Things you will likely edit

| What | Where |
| --- | --- |
| Event names, dates, descriptions, **timings** (`timeLabel`), card photos, gallery photos | `src/data/weddingEvents.ts` |
| Venue, countdown target, WhatsApp message, **website URL**, music file | `src/data/weddingConfig.ts` |
| Photos | `public/images/` (replace files or point the config at new ones) |

- **Timings:** every event shows "Time to be announced". When final, change `timeLabel` in `weddingEvents.ts`.
  Calendar entries are currently all-day; add start/end times in `src/utils/calendar.ts` once the timings are known.
- **Website URL:** set `siteUrl` in `weddingConfig.ts` after deploying. If left empty, the WhatsApp message uses the address the page is opened from.
- **Music:** nothing starts until the visitor presses the play button. By default a soft instrumental is generated in the browser.
  To use your own track, add it to `public/audio/` and set `musicSrc: './audio/your-song.mp3'`.
- **Gallery placeholders:** the Engagement and Family tiles are placeholders (`isPlaceholder: true`). Swap in real photos and remove that flag.
- **Map:** the venue "map" is an illustration only. Directions use the venue's text address with Google Maps; no coordinates are used.
