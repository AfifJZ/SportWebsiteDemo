# SportWebsiteDemo

Firehawk: a static demo website for a guided extreme sports business in Malaysia. Student project. No backend: the booking and contact forms validate in the browser and send nothing.

## Design

- Figma file (design system, desktop, mobile and tablet screens): https://www.figma.com/design/DMt65SsbpFodh8oPVdijHU
- Fonts: Barlow and Barlow Condensed, self-hosted in `Group Project/Assets/fonts/` (SIL Open Font License, see `OFL.txt`).
- Colours: ink `#121a17`, paper `#f5f2eb`, fire `#c8361a`, fire on dark `#ff7a45`. Text colours pass WCAG AA.
- Layout works at phone (375 px), tablet (768 px) and desktop (1440 px) widths.

## Run it

Open `index.html` (or `Group Project/Home/home.html`) in a browser. No build step is needed to view the site.

## Edit it

Every page is generated from one file, `tools/build-pages.mjs`. Business details, sports, prices, page copy and the legal pages live there.

```
node tools/build-pages.mjs
```

Shared styles: `Group Project/Assets/css/site.css`. Shared behaviour (menu, cookie choice, demo forms, booking dialog): `Group Project/Assets/js/site.js`.

## Before using this for a real business

- Replace the placeholder business details in `tools/build-pages.mjs` (company name, registration number, address, phone, email).
- Have a Malaysian lawyer review the Terms, Privacy, Refund and Cookie pages (PDPA 2010, Consumer Protection Act 1999).
- Record the source and licence of every photo and video in the credits section of the About page. None of the images are AI generated; keep it that way.
- Connect the forms to a real service and update the Privacy Policy and Cookie Policy for anything it stores or loads.
