import { photos, productPhotos } from './images.js'

// Product catalogue. Names are stand-ins and every [bracketed] value is a
// placeholder: replace with real details. Add photos by putting files in
// src/assets/ and swapping them in src/data/images.js (see README).

export const categories = ['Totes', 'Slings', 'Clutches', 'Mini bags']

export const colours = [
  { name: 'Sand', hex: '#D4A574' },
  { name: 'Clay', hex: '#A0826D' },
  { name: 'Walnut', hex: '#5C4A42' },
  { name: 'Ivory', hex: '#EFE9E1' },
]

const details = {
  size: '[W x H x D cm]',
  material: '[Outer fabric, lining]',
  closure: '[Zip, magnet, strap drop]',
  care: '[How to clean it]',
}

const description =
  '[Two or three lines about this bag: the fabric, how roomy it is, the lining and what it fits.]'

export const products = [
  { slug: 'everyday-tote', name: 'Everyday Tote', category: 'Totes', tone: 'bg-tint-2', isNew: true },
  { slug: 'crescent-sling', name: 'Crescent Sling', category: 'Slings', tone: 'bg-tint-1', isNew: true },
  { slug: 'pleated-clutch', name: 'Pleated Clutch', category: 'Clutches', tone: 'bg-tint-3', isNew: true },
  { slug: 'mini-top-handle', name: 'Mini Top-Handle', category: 'Mini bags', tone: 'bg-tint-1', isNew: true },
  { slug: 'market-basket', name: 'Market Basket', category: 'Totes', tone: 'bg-tint-3', isNew: true },
  { slug: 'bucket-bag', name: 'Bucket Bag', category: 'Slings', tone: 'bg-tint-2' },
  { slug: 'coin-pouch', name: 'Coin Pouch', category: 'Mini bags', tone: 'bg-tint-3' },
  { slug: 'evening-clutch', name: 'Evening Clutch', category: 'Clutches', tone: 'bg-tint-1' },
].map((p) => ({
  price: '₹ [Price]',
  description,
  details,
  colours,
  ...p,
  // Gallery: front, worn, inside, detail. Only the first is product-specific
  // for now; the other three are shared stand-ins (see images.js).
  images: [productPhotos[p.slug], photos.detailWorn, photos.detailInside, photos.detailLeather],
}))

export const getProduct = (slug) => products.find((p) => p.slug === slug)
