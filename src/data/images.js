// Every photo on the site, in one place.
//
// These are free Unsplash stock photos (unsplash.com/license) standing in
// until SS Handmade's own photos are ready. To replace one, import your file
// and put it in place of the `stock(...)` call, e.g.
//   import heroSand from '../assets/photos/hero-sand.jpg'
//   heroSand: heroSand,
//
// Open the site with #/?slots (or any page + ?slots) to see each photo's
// slot name printed on it.

import heroRedBag from '../assets/photos/hero-red-bag.png'

const stock = (id, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

export const photos = {
  // Home: hero, one bag per colourway (portrait 4:5, product on a plain backdrop)
  heroSand: heroRedBag,
  heroClay: stock('photo-1718622795525-2295971921ba'),
  heroWalnut: stock('photo-1749294435697-386a322bab8d'),
  heroIvory: stock('photo-1761646238176-b480909e6ba6'),

  // Home: "For the everyday" collection feature (portrait 4:5)
  collection: stock('photo-1524679813234-66a389fe1a42'),

  // Home: bag floating over the "100% handmade" band (portrait 4:5)
  proofBand: stock('photo-1657603487733-66eb1ee1b3ed', 900),

  // Home: category tiles, lifestyle shots of the bag being worn (landscape 4:3)
  categoryTotes: stock('photo-1630381260512-e3fe55c11973', 1400),
  categorySlings: stock('photo-1523779105320-d1cd346ff52b', 1400),
  categoryClutches: stock('photo-1783700475349-46e60e2c959c', 1400),
  categoryMini: stock('photo-1559127452-9328c6b697bd', 1400),

  // Home: "Slow & sturdy" making shot (landscape 4:3)
  approach: stock('photo-1606501126768-b78d4569d3f9', 1400),

  // Our story: maker at work (portrait 3:4) and three process shots (4:5)
  aboutMaker: stock('photo-1795521892107-143ca5a5e956'),
  aboutCutting: stock('photo-1557185602-2bee13540a9c', 900),
  aboutStitching: stock('photo-1578353022142-09264fd64295', 900),
  aboutFinished: stock('photo-1628483211662-9bcc692c46dc', 900),

  // Product pages: shared stand-ins for the extra gallery views
  detailLeather: stock('photo-1630484179057-75e24310e2ff', 900),
  detailWorn: stock('photo-1527383214149-cb7be04ae387', 900),
  detailInside: stock('photo-1605733513597-a8f8341084e6', 900),
}

// Product pages: main photo per bag (portrait 4:5, plain backdrop).
export const productPhotos = {
  'everyday-tote': stock('photo-1544816155-12df9643f363', 1000),
  'crescent-sling': stock('photo-1718622795525-2295971921ba', 1000),
  'pleated-clutch': stock('photo-1761646238176-b480909e6ba6', 1000),
  'mini-top-handle': stock('photo-1760624294582-5341f33f9fa4', 1000),
  'market-basket': stock('photo-1524679813234-66a389fe1a42', 1000),
  'bucket-bag': stock('photo-1657603487733-66eb1ee1b3ed', 1000),
  'coin-pouch': stock('photo-1749294435694-ce3c586591e6', 1000),
  'evening-clutch': stock('photo-1645276241987-7a7c14bf88f9', 1000),
}
