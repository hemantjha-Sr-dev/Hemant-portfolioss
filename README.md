# Hemant Jha - Portfolio Website

Portfolio of Hemant Jha, a full stack developer in Delhi, India, built with React and Vite.

**Live demo:** https://hemant-jha-portfolio.vercel.app

## Features

- Single-page portfolio: products, projects, skills, experience, education and contact
- Case study for each client project, with its own URL at `/projects/:id`
- Services page at `/services` with the work process and FAQ
- Product cards that link to the Paylane, Parosa and Clinic Queue demo apps
- Intro video that loads only when played, with separate phone and wide-screen versions
- Light and dark themes: light by default on phones, dark on larger screens
- Accessibility panel: text size, high contrast, reduced motion and read aloud
- Contact form with validation, delivered by email through Web3Forms
- Chat assistant: AI answers from Gemini through a serverless function, with fixed answers as a fallback
- Static HTML for each public page, generated at build time for search engines

## Tech stack

- React 19 and Vite 8, JavaScript with JSDoc types
- Plain CSS with custom properties
- Zod for validation, Lucide for icons
- Vercel for hosting and the chat function (`api/chat.js`)
- Web3Forms for the contact form, Google Gemini for chat
- ESLint and Prettier

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build to `dist/` and generate the static SEO pages |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files with Prettier |

### Environment variables

Used only by the chat function:

| Name | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | For AI answers | Google Gemini API key |
| `GEMINI_MODEL` | No | Overrides the default model |

The site runs without them. `npm run dev` does not run the `api/` folder, so the chat uses its fixed answers locally.

The contact form needs no environment variable. Its Web3Forms access key, which is meant to be public, is `web3formsKey` in `src/data/site.json`. Use your own key if you reuse this project.

## Folder structure

```
api/          Chat serverless function
public/       Images, icons, videos, resume, sitemap and robots.txt
scripts/      Static SEO page generator
shared/       Services, FAQ and form validation shared by site and API
src/
  components/ UI components and page sections
  data/       Site content as JSON
  hooks/      Theme, accessibility, scroll and modal logic
  styles/     theme.css
  utils/      Small helpers
```

To change content, edit the JSON files in `src/data/` or `shared/services.js`.

## Contact

- Email: [hemantjha8191@gmail.com](mailto:hemantjha8191@gmail.com)
- LinkedIn: [hemant-jha-senior-frontend-developer](https://www.linkedin.com/in/hemant-jha-senior-frontend-developer)
- GitHub: [hemantjha-Sr-dev](https://github.com/hemantjha-Sr-dev)
- WhatsApp: [wa.me/918700858191](https://wa.me/918700858191)
- Instagram: [hemantjha_sr_dev_](https://www.instagram.com/hemantjha_sr_dev_)
