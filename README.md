# sarumino.com

The source of [sarumino.com](https://sarumino.com), Alex Brown's portfolio and blog. It's a single-page React app built with Vite and Tailwind CSS. It started as a Figma Make export.

## What's here

- **Blog** (`src/app/components/Blog.tsx`, `BlogPost.tsx`): articles come from a separate API. Posts filter by tag, and the chosen tags are kept in the URL so a filtered list can be linked to.
- **Contact form** (`src/app/components/Contact.tsx`): has a hidden honeypot field, and a bot check before each message is sent.
- **Bot check** (`src/lib/botCheck.ts`): the browser solves a small proof-of-work puzzle from the API, using [ALTCHA](https://altcha.org) in Web Workers. It needs no cookies or outside service, and the solver is downloaded only when someone sends a message.
- **Portfolio links** (`src/data/portfolioLinks.json`): the projects listed on the home page.
- **Server config** (`sarumino-nginx.conf`): redirects, caching and the single-page-app fallback.

The API itself lives in a separate repository.

## Running it

```sh
npm install
cp .env.example .env   # then fill in the keys
npm run dev
```

Without valid keys, the pages still load but show no articles, and the contact form can't send.

`npm run build` writes the finished site to `dist/`.
