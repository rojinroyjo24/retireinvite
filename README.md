# Retirement Celebration Invitation

A clean, mobile-first single-page retirement invitation website written in first person (from the father's perspective).

## Scripts

- `pnpm dev`: Start the local development server (port 3000).
- `pnpm build`: Build the production static bundle into `dist/`.
- `pnpm preview`: Preview the built production site locally.
- `pnpm check`: Run TypeScript type checking.

## Customizing Details

Edit the `event` object at the top of `client/src/pages/Home.tsx` to update:

- `honouree` (father's name)
- `designation`
- `dateLabel`, `timeLabel`, and countdown target
- `venue` and Google Maps link (`maps`)
- `phone` and `phoneDisplay`
- `years` of service

You can also replace the portrait placeholder in `client/src/pages/Home.tsx` with a photo, and update the meta tags in `client/index.html` and `public/og-preview.svg`.
