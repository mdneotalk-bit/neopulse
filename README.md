# MD-Neo Talks — Health Education

A clear, practical health education website for the MD-Neo Talks YouTube channel: https://www.youtube.com/@MDNeoTalks

Built with React, Vite and React Router. The visual identity is editorial, accessible and calm, with a cool blue-teal palette and system-serif display typography.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

Requires Node 18+.

## Project structure

- `src/data/videos.js` — channel details, video catalogue and topic categories.
- `src/data/posts.js` — written health articles generated from the video catalogue.
- `src/data/news.js` — curated health-news content.
- `src/data/tips.js` — short health education tips.
- `src/components/` — homepage sections, navigation, article cards and shared UI.
- `src/pages/` — home, article and news article routes.
- `src/index.css` — design tokens and global styles.
- `api/` and `netlify/functions/` — live health-news feed handlers.

## Content and links

Add or edit channel videos in `src/data/videos.js`. Add long-form article copy in `src/data/posts.js`. Health news and quick tips live in their respective data files. Social links are managed in `src/data/socials.js`.

The live health headlines endpoint is retained. The newsletter form currently validates and displays a local confirmation state only; it does not yet store subscribers. Connect an email provider before presenting it as an active mailing list.

## Deployment

The project remains a Vite single-page application. Keep the existing Vercel/Netlify rewrite configuration and serverless news functions when deploying.

## Health information disclaimer

MD-Neo Talks is for general health education only and is not a substitute for professional medical advice, diagnosis or treatment. Keep the disclaimer visible on article pages and in the site footer.
