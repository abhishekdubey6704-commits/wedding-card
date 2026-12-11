# Shivani & Abhishek — Royal Wedding Invitation

A mobile-first React + Vite wedding invitation inspired by a midnight-black and antique-gold royal Indian aesthetic.

## Features
- Animated palace-door welcome screen
- Interactive date reveal and live countdown to the first celebration
- Event timeline with Google Calendar links
- Event-wise dress-code colour palettes
- Hindi / English interface toggle
- Guest name and per-event guest-count RSVP builder that opens WhatsApp
- Responsive photo gallery with lightbox
- Netlify-ready static deployment

## Wedding schedule
- Haldi and Mehndi — Saturday, 23 January 2027
- Sangeet — Sunday, 24 January 2027
- Wedding — Monday, 25 January 2027
- Reception — Tuesday, 26 January 2027

Location currently shown: Ashoknagar, Madhya Pradesh. Event timings and exact venue details can be added when finalized.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Personalize
Edit `src/config.js` to update names, dates, event copy, location, gallery images and optional YouTube video ID. The RSVP flow creates a WhatsApp message on the guest's device; it does not store guest data or send anything automatically.

## Netlify
Build command: `npm run build`
Publish directory: `dist`
