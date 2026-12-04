import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import iconSand from '../assets/icon-sand.svg'
import { ButtonLink, Container } from '../components/ui.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { categories, products } from '../data/products.js'
import { whatsappLink } from '../data/site.js'

const filters = ['All', ...categories]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const reduce = useReducedMotion()
  const style = filters.includes(params.get('style')) ? params.get('style') : 'All'
  const shown = style === 'All' ? products : products.filter((p) => p.category === style)

  const pick = (f) => setParams(f === 'All' ? {} : { style: f }, { replace: true })

  return (
    <Container className="pb-26 pt-14">
      <div className="flex max-w-[40em] flex-col gap-4">
        <h1 className="font-display text-[clamp(40px,4.6vw,64px)] font-bold leading-[1.02] tracking-[-0.03em]">All bags</h1>
        <p className="text-lg leading-relaxed text-muted">
          Every piece is made by hand in small batches. Tap a bag to see its colours and order it.
        </p>
      </div>

      <div role="group" aria-label="Filter by style" className="my-9 flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = f === style
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => pick(f)}
              className={`min-h-11 cursor-pointer rounded-full border-[1.5px] px-5 text-[15px] transition duration-300 ease-soft active:scale-[0.97] ${
                on ? 'border-walnut bg-walnut font-semibold text-paper' : 'border-[#cfc2b7] font-medium hover:border-walnut'
              }`}
            >
              {f}
            </button>
          )
        })}
      </div>

      <p className="mb-5 text-[15px] text-muted" aria-live="polite">
        {shown.length === 1 ? '1 bag' : `${shown.length} bags`}
      </p>

      {shown.length === 0 ? (
        <p className="rounded-3xl bg-surface p-10 text-center text-muted">No bags in this style yet. Message us and we can make one.</p>
      ) : (
        <motion.div layout={!reduce} className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.div
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={p} showCategory />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <div className="mt-24 flex flex-wrap items-center gap-x-12 gap-y-7 rounded-[32px] bg-surface p-7 md:p-14">
        <img src={iconSand} alt="" className="w-[72px] flex-none" />
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
          <h2 className="font-display text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.02em]">Want it in another colour?</h2>
          <p className="max-w-[36em] text-[17px] leading-relaxed text-muted">
            Most bags can be made to order. Send us the bag you like and the colour you have in mind.
          </p>
        </div>
        <ButtonLink to={whatsappLink("Hi SS Handmade! I'd like a bag made to order in a different colour.")}>
          Order on WhatsApp
        </ButtonLink>
      </div>
    </Container>
  )
}
