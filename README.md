# CareHarbour Canada website

React, TypeScript, Vite and Tailwind CSS. Every page is prerendered to HTML, so the site runs on any static host.

```bash
npm install
npm run dev      # work on the site
npm run build    # writes the finished site to dist/
```

**Hosting:** build command `npm run build`, publish folder `dist` (already set for Netlify in `netlify.toml`). Set `SITE_URL` to the public address, such as `https://example.ca`, to add canonical links, the sharing image and a sitemap. Netlify provides the address by itself.

## Where things are

- `src/content/`: articles, the eight support areas, official services, page titles and menus
- `src/pages/`: the pages
- `src/components/Art.tsx`: the illustrations, drawn in code in the brand colours
- `src/components/Form.tsx`: the forms, delivered to the CareHarbour inbox through FormSubmit

The Wellness Assessment is a separate platform. Its address is `ASSESSMENT_URL` in `src/content/site.ts`.
