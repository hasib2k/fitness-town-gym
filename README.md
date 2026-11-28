# Fitness Town Gym: demo website

A one-page site for Fitness Town Gym (Level 02, Hazi Nur Nobi Complex, Progati Sarani, Middle Badda, Dhaka), built with Next.js 15, Tailwind CSS 4, Motion and Lenis. Frontend only: no backend, no database. Contact actions open WhatsApp, the phone dialer, email or Google Maps.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy (Vercel)

Import this repository on vercel.com and press Deploy. No settings or environment variables to change.

## Edit content

- Business details, membership plans, services and gallery: `src/content/gym.ts`
- Photos and logo: `public/gym/` (from the gym's Google Maps listing and Facebook page)

## Sections

Preloader → pinned hero (headline, a stack of real gym photo cards, giant chapter word, chapter pill bar) → highlight cards → marquee → about → programs accordion → membership plans → marquee → the floor → orange call-to-action band → join form (WhatsApp) → sideways-sliding columns (programs, numbers, visit, map) → champions → FAQ → footer.
