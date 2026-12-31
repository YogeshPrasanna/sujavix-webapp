# SUJAVIX GLOBAL

React 19, Vite, Tailwind CSS v4 and React Router in declarative mode. All site media and the Latin subsets of Cormorant Garamond and Plus Jakarta Sans are local. No credentials or backend required.

## Local use

Use a current Node.js LTS supported by Vite. From the project root run

```sh
npm install
npm run dev
```

For a production build and checks run

```sh
npm run lint
npm run build
npm test
npm run preview
```

The tests use local Chrome through Playwright and start a temporary Vite preview server. Set BROWSER_CHANNEL to msedge to use installed Edge. No enquiry is sent during testing.

## Project layout

- `src/main.jsx` and `src/pages/` implement the six pages and fallback route.
- `src/components/` and `src/hooks.js` handle the shell, dialogs, images, video playback, metadata and viewport state.
- `src/data/` contains the buyer-facing content, references, stage data, trade records and enquiry templates.
- `src/index.css` holds the theme and shared styles. Page-specific rules live alongside it.
- `public/` is copied into the deployable `dist/` folder. Keep private files outside public.
- `docs/` contains original client material. The application does not rely on this folder at runtime.
- `tests/site.test.js` exercises the production build at desktop, laptop, tablet and phone widths.

## Publishing

Complete [TEMP_ASSETS_TODO.md](TEMP_ASSETS_TODO.md) first. Use a commercial-eligible plan for this B2B website. [Vercel’s Hobby terms](https://vercel.com/legal/terms) limit free use to personal or non-commercial projects.

1. Import the root as a Vite project on Vercel. Use `npm run build` and output directory `dist`. The root `vercel.json` provides SPA rewrites. Check direct links including `/products?category=Granite` and `/contact` on the preview.
2. In [Vercel project settings](https://vercel.com/docs/domains/working-with-domains/add-a-domain), add the confirmed apex and www domain. Choose the primary hostname.
3. If Hostinger manages DNS, open [DNS / Nameservers](https://www.hostinger.com/support/1583249-how-to-manage-dns-records-at-hostinger/) in hPanel. Apply the exact A and CNAME target values Vercel displays for the apex and www. Preserve mail and unrelated records. Add any required verification TXT.
4. Verify HTTPS, redirects, direct links and the two draft handoffs after DNS propagation.
