import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { WhatsappLogo } from '@phosphor-icons/react'
import { ButtonLink, Container, Photo, Reveal, SectionTitle } from '../components/ui.jsx'
import ProductCard from '../components/ProductCard.jsx'
import NotFound from './NotFound.jsx'
import { getProduct, products } from '../data/products.js'
import { instagramLink, whatsappLink } from '../data/site.js'

const views = [
  { label: 'Front view', tone: 'bg-tint-2' },
  { label: 'Side view', tone: 'bg-tint-1' },
  { label: 'Inside view', tone: 'bg-tint-3' },
  { label: 'Carried on the shoulder', tone: 'bg-sand' },
]

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  // key on slug so gallery and colour reset when moving between products
  return product ? <ProductView key={slug} product={product} /> : <NotFound />
}

function ProductView({ product }) {
  const [view, setView] = useState(0)
  const [colour, setColour] = useState(0)
  const reduce = useReducedMotion()

  const colourName = product.colours[colour].name
  const orderText = `Hi SS Handmade! I'd like to order the ${product.name} in ${colourName}.`
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4)

  return (
    <Container className="pb-26 pt-7">
      <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-2 text-[15px] text-muted">
        <Link to="/shop" className="py-2 underline-offset-4 hover:underline">Shop</Link>
        <span aria-hidden className="py-2">/</span>
        <Link to={`/shop?style=${encodeURIComponent(product.category)}`} className="py-2 underline-offset-4 hover:underline">{product.category}</Link>
        <span aria-hidden className="py-2">/</span>
        <span aria-current="page" className="py-2 text-walnut">{product.name}</span>
      </nav>

      <section className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-col gap-3 lg:flex-[1.15]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={view}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Photo
                  src={product.images[view]}
                  alt={`${product.name}, ${views[view].label.toLowerCase()}`}
                  tone={views[view].tone}
                  slot={view === 0 ? `product: ${product.slug}` : ['', 'detailWorn', 'detailInside', 'detailLeather'][view]}
                  eager
                  className="h-full w-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                aria-label={v.label}
                aria-pressed={i === view}
                onClick={() => setView(i)}
                className={`aspect-square cursor-pointer overflow-hidden rounded-[18px] border-2 transition ${
                  i === view ? 'border-walnut' : 'border-transparent hover:border-line'
                }`}
              >
                <Photo src={product.images[i]} alt="" tone={v.tone} iconSize="w-0" className="h-full w-full" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-2 lg:sticky lg:top-28 lg:flex-1">
          <div className="flex flex-col gap-2.5">
            <h1 className="font-display text-[clamp(38px,3.8vw,56px)] font-bold leading-[1.02] tracking-[-0.03em]">{product.name}</h1>
            <p className="text-[22px] font-semibold">{product.price}</p>
          </div>
          <p className="text-[17px] leading-relaxed text-muted">{product.description}</p>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-[15px]">
              <span className="font-semibold">Colour:</span> {colourName}
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {product.colours.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={i === colour}
                  onClick={() => setColour(i)}
                  style={{ backgroundColor: c.hex }}
                  className={`size-12 cursor-pointer rounded-full border-[3px] border-paper transition duration-300 active:scale-95 ${
                    i === colour ? 'shadow-[0_0_0_2px_#5c4a42]' : 'shadow-[0_0_0_1px_#cfc2b7] hover:shadow-[0_0_0_1px_#5c4a42]'
                  }`}
                />
              ))}
            </div>
          </fieldset>

          <div className="mt-1 flex flex-col gap-2.5">
            <ButtonLink to={whatsappLink(orderText)} className="min-h-14 w-full text-[17px]">
              <WhatsappLogo size={20} aria-hidden />
              Order on WhatsApp
            </ButtonLink>
            <ButtonLink to={instagramLink()} variant="outline" className="min-h-14 w-full text-[17px]">
              Message on Instagram
            </ButtonLink>
            <p className="mt-1 text-[15px] leading-normal text-muted">
              Your message will read “{product.name} in {colourName}”. Made to order in [making time].
            </p>
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 text-[15px]">
            {[
              ['Size', product.details.size],
              ['Material', product.details.material],
              ['Closure and straps', product.details.closure],
              ['Care', product.details.care],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="mb-1 font-semibold">{k}</dt>
                <dd className="leading-normal text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mt-26">
        <SectionTitle className="mb-7 text-[clamp(28px,2.8vw,40px)]!">You might also like</SectionTitle>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-4">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </Container>
  )
}
