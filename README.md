# SS Handmade website

React site for SS Handmade, handmade handbags for women. Orders happen over WhatsApp and Instagram, so there is no cart or checkout.

**Stack:** Vite, React 19, React Router, Tailwind CSS v4, Motion, Phosphor icons, self-hosted fonts (Bricolage Grotesque and Figtree).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build locally
```

## Before going live

1. **Contact details:** open `src/data/site.js` and fill in `whatsappNumber` (country code + number, digits only, e.g. `919876543210`), `instagramHandle` and `email`. Every WhatsApp button, including the pre-filled order messages, reads from here.
2. **Products:** edit `src/data/products.js`. Names are stand-ins, and anything in `[brackets]` is a placeholder (price, description, size, material, care).
3. **Photos:** the site currently shows free Unsplash stock photos so you can see the layout. Every photo is listed in `src/data/images.js`; swap each `stock(...)` for an imported file of your own (put files in `src/assets/photos/`). Open any page with `?slots` (e.g. `/#/?slots`) to see each photo's slot name printed on it. See **Photos needed** below.
4. **Other placeholders:** search the project for `[` to find the rest (founder name on Our story, making time, FAQ answers on Contact).

## Photos needed

**47 photos for the full site, or 23 at minimum** (one photo per product, sharing the extra gallery views).

| Where | Slot names in `images.js` | Count | Shape | What to shoot |
|---|---|---|---|---|
| Home hero | `heroSand`, `heroClay`, `heroWalnut`, `heroIvory` | 4 | portrait 4:5 | The Everyday Tote in each colour, plain light backdrop, same angle each time |
| Home, "For the everyday" | `collection` | 1 | portrait 4:5 | Market totes or baskets, styled |
| Home, "100% handmade" band | `proofBand` | 1 | portrait 4:5 | One bag, plain backdrop |
| Home, category tiles | `categoryTotes`, `categorySlings`, `categoryClutches`, `categoryMini` | 4 | landscape 4:3 | Each style being worn or carried; keep the lower left calm, the label sits there |
| Home, "Slow & sturdy" | `approach` | 1 | wide 16:10 | Making shot: stitching, cutting, the worktable |
| Product cards + gallery | `productPhotos[slug]` | 8 | portrait 4:5 | Front view of each bag on a plain backdrop |
| Product gallery extras | `detailWorn`, `detailInside`, `detailLeather` | 3 per bag (24) | portrait 4:5 | Worn, inside, close-up detail. Currently 3 shared stand-ins |
| Our story | `aboutMaker`, `aboutCutting`, `aboutStitching`, `aboutFinished` | 4 | 3:4 and 4:5 | The maker at work, then three steps of making |

Shoot at least 1600 px on the long side; the site resizes them. Best sellers and the shop reuse the product photos, so they need nothing extra.

The stock photos are free under the [Unsplash License](https://unsplash.com/license). They load from Unsplash's servers, so they show when you run the site locally or host it, but not inside a claude.ai preview, which blocks outside images. There, each slot shows a labelled placeholder instead.

## Structure

```
src/
  data/site.js          contact details + WhatsApp link builder
  data/products.js      catalogue, categories, colours
  data/images.js        every photo on the site (stock for now)
  components/ui.jsx     ButtonLink, Button, Photo, Reveal, Container, SectionTitle
  components/Header.jsx desktop nav + mobile hamburger menu
  components/Footer.jsx
  components/ProductCard.jsx
  pages/                Home, Shop, Product, About, Contact, NotFound
  index.css             brand tokens (colours, fonts) as Tailwind theme
```

## Notes

- **Routing** uses `HashRouter` (URLs look like `/#/shop`), so the site works on any static host, GitHub Pages included, with no server setup. If your host supports SPA rewrites, switch to `BrowserRouter` in `src/main.jsx` for clean URLs.
- **Shop filters** live in the URL (`/#/shop?style=Totes`), so filtered views can be shared and linked from the footer.
- **Contact form** has no backend: it validates, then opens WhatsApp with the enquiry written out, ready to send.
- **Brand colours** follow the logo kit. Sand (`#D4A574`) is decoration only, since it is too light for text.
- **Motion** respects the visitor's "reduce motion" setting.
