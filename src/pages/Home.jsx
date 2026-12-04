import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  CaretLeft,
  CaretRight,
  Heart,
  Package,
  Scissors,
  Stack,
  WhatsappLogo,
} from '@phosphor-icons/react'
import BagMark from '../components/BagMark.jsx'
import { ButtonLink, Container, Photo, Reveal } from '../components/ui.jsx'
import { photos } from '../data/images.js'
import ProductCard from '../components/ProductCard.jsx'
import { categories, products } from '../data/products.js'
import { whatsappLink } from '../data/site.js'

const ease = [0.16, 1, 0.3, 1]

/* Each colourway retints the whole hero: background, poster word and bag. */
const colourways = [
  { name: 'Sand', photo: photos.heroSand, slot: 'heroSand', bg: 'from-[#efdcc3]', word: 'text-[#e3c7a3]', fill: '#D4A574', outline: '#5C4A42', dot: '#D4A574' },
  { name: 'Clay', photo: photos.heroClay, slot: 'heroClay', bg: 'from-[#e3d2c6]', word: 'text-[#cdb3a1]', fill: '#A0826D', outline: '#4a3b34', dot: '#A0826D' },
  { name: 'Walnut', photo: photos.heroWalnut, slot: 'heroWalnut', bg: 'from-[#ddd0c7]', word: 'text-[#bfa999]', fill: '#5C4A42', outline: '#33281f', dot: '#5C4A42' },
  { name: 'Ivory', photo: photos.heroIvory, slot: 'heroIvory', bg: 'from-[#efe9e2]', word: 'text-[#ddd2c6]', fill: '#FBF8F4', outline: '#5C4A42', dot: '#EFE9E1' },
]

function Chip({ tag, children, className = '' }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-walnut/15 bg-white/60 py-1 pl-1 pr-3.5 text-[13px] text-muted backdrop-blur ${className}`}>
      <span className="rounded-full border border-walnut/20 bg-tint-2 px-2 py-0.5 text-xs font-semibold text-walnut">{tag}</span>
      {children}
    </p>
  )
}

/* ---------------------------------------------------------------- Hero */
function Hero() {
  const reduce = useReducedMotion()
  const c = colourways[0]
  const order = `Hi SS Handmade! I'd like to order the Everyday Tote in ${c.name}.`

  return (
    <section className={`relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-gradient-to-b ${c.bg} to-paper transition-colors duration-700`}>
      <h1 className="sr-only">SS Handmade: handmade handbags for women</h1>

      <div className="flex flex-1 flex-col items-center px-5 pt-28 md:pt-28">
        <Chip tag="New">Stitched by hand, one at a time</Chip>

        <div className="relative mt-4 flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center">
          <p
            aria-hidden
            className={`font-poster select-none text-center text-[clamp(88px,16vw,250px)] uppercase ${c.word} transition-colors duration-700`}
          >
            Handmade
          </p>

          <div className="relative -mt-[13vw] w-[clamp(280px,34vw,440px)] md:-mt-[9vw]">
            <AnimatePresence mode="wait">
              <motion.div
                key={c.name}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, rotate: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20, rotate: 8, scale: 0.92 }}
                transition={{ duration: 0.6, ease }}
              >
                <div className="animate-float">
                  <Photo
                    src={c.photo}
                    alt={`Everyday Tote in ${c.name}`}
                    slot={c.slot}
                    eager
                    transparent
                    className="aspect-[4/5] w-full"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="mx-auto mt-6 h-6 w-2/3 rounded-[50%] bg-walnut/15 blur-md" />
          </div>
        </div>
      </div>

      <Container className="relative flex flex-col items-start gap-6 pb-8 pt-6 md:-mt-28 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-[260px] flex-col items-start gap-2">
          <p className="text-[15px] font-semibold">Everyday Tote, {c.name}</p>
          <p className="text-[15px] leading-snug text-muted">A roomy bag for every day, cut and stitched by hand.</p>
          <ButtonLink to={whatsappLink(order)} className="mt-1 min-h-10! gap-2! px-4! text-sm!">
            <WhatsappLogo size={16} aria-hidden />
            Order now
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------- New collection */
function NewCollection() {
  return (
    <section className="flex flex-col items-center px-5 py-28 text-center md:py-36">
      <Reveal className="flex flex-col items-center gap-4">
        <Chip tag="New">The market collection</Chip>
        <h2 className="font-display text-[clamp(40px,5vw,68px)] font-bold leading-none tracking-[-0.035em]">For the everyday.</h2>
      </Reveal>
      <Reveal delay={0.1} className="relative my-12 w-[min(78vw,400px)]">
        <Photo src={photos.collection} alt="Woven market totes with leather handles" slot="collection" className="aspect-[4/5] w-full -rotate-3 rounded-[32px] shadow-[0_40px_60px_-30px_rgba(92,74,66,0.5)]" />
        <div aria-hidden className="mx-auto mt-5 h-5 w-2/3 rounded-[50%] bg-walnut/12 blur-md" />
      </Reveal>
      <Reveal delay={0.15} className="flex max-w-[26em] flex-col items-center gap-6">
        <p className="text-lg leading-relaxed text-muted">
          Roomy totes and baskets for markets, work and everything in between. Each one made by hand in small batches.
        </p>
        <ButtonLink to="/shop?style=Totes">Shop the collection</ButtonLink>
      </Reveal>
    </section>
  )
}

/* -------------------------------------------------------------- Delivery */
const parcels = [
  { x: '4%', y: '18%', r: -14, s: 0.9 },
  { x: '24%', y: '58%', r: 8, s: 1 },
  { x: '44%', y: '8%', r: -4, s: 1.15 },
  { x: '64%', y: '52%', r: 12, s: 0.95 },
  { x: '82%', y: '14%', r: -9, s: 0.85 },
]

function Delivery() {
  const reduce = useReducedMotion()
  return (
    <section className="overflow-hidden pb-24">
      <Reveal className="flex flex-col items-center gap-5 px-5 text-center">
        <h2 className="font-display text-[clamp(40px,5vw,68px)] font-bold leading-none tracking-[-0.035em]">Packed by hand.</h2>
        <p className="max-w-[24em] text-lg leading-relaxed text-muted">
          Every bag is wrapped in tissue, boxed with care and sent to your door, with tracking shared on WhatsApp.
        </p>
        <Link to="/contact" className="inline-flex min-h-10 items-center rounded-full bg-tint-1 px-4 text-sm font-semibold transition-colors hover:bg-tint-2">
          How ordering works
        </Link>
      </Reveal>
      <div className="relative mx-auto mt-10 h-[300px] max-w-[1100px] md:h-[380px]">
        {parcels.map((p, n) => (
          <motion.div
            key={n}
            aria-hidden
            initial={reduce ? false : { opacity: 0, y: 60, rotate: p.r * 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.r }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: n * 0.08, ease }}
            style={{ left: p.x, top: p.y, scale: p.s }}
            className="absolute flex aspect-[5/4] w-[clamp(96px,15vw,170px)] items-center justify-center rounded-xl bg-[#c99d6c] shadow-[inset_0_-10px_0_rgba(92,74,66,0.12),0_24px_30px_-18px_rgba(92,74,66,0.5)]"
          >
            <span className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2 bg-[#b88a5a]" />
            <span className="relative flex size-[38%] items-center justify-center rounded-full bg-paper">
              <BagMark fill="#D4A574" className="w-[62%]" />
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- Proof band */
function ProofBand() {
  return (
    <section className="relative">
      <div className="bg-walnut text-paper">
        <Container className="relative grid min-h-[340px] grid-cols-2 items-center gap-6 py-14 md:min-h-[400px]">
          <div className="flex flex-col gap-1">
            <p className="text-lg font-semibold md:text-2xl">Made by hand</p>
            <p className="font-poster text-[clamp(84px,13vw,200px)]">100%</p>
          </div>
          <p className="font-poster justify-self-end text-right text-[clamp(64px,10vw,160px)] uppercase">
            Hand
            <br />
            made
          </p>
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[clamp(160px,24vw,330px)] -translate-x-1/2 -translate-y-[12%]">
            <Photo src={photos.proofBand} alt="" slot="proofBand" className="aspect-[4/5] w-full rotate-6 rounded-[28px] border-[6px] border-paper shadow-[0_40px_60px_-25px_rgba(0,0,0,0.5)]" />
          </div>
        </Container>
      </div>
      <Container className="grid gap-8 pb-28 pt-24 md:grid-cols-2 md:pt-36">
        <p className="max-w-[22em] text-lg leading-relaxed text-muted">
          No factory lines. Every bag is cut, stitched and finished by one pair of hands, so small marks of the making stay in.
        </p>
        <p className="font-display text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.02] tracking-[-0.03em] md:justify-self-end md:text-right">
          One pair
          <br />
          of hands
        </p>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------- Best sellers */

function BestSellers() {
  const track = useRef(null)
  const items = products.slice(0, 6)
  const scrollBy = (dir) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <section className="pb-28">
      <Container className="mb-8 flex items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-[clamp(40px,5vw,68px)] font-bold leading-none tracking-[-0.035em]">Best sellers</h2>
          <Link to="/shop" className="inline-flex min-h-10 items-center self-start rounded-full bg-tint-1 px-4 text-sm font-semibold transition-colors hover:bg-tint-2">
            View all
          </Link>
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" aria-label="Previous" onClick={() => scrollBy(-1)} className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-tint-1 transition hover:bg-tint-2 active:scale-95">
            <CaretLeft size={20} weight="bold" aria-hidden />
          </button>
          <button type="button" aria-label="Next" onClick={() => scrollBy(1)} className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-walnut text-paper transition hover:bg-[#4a3b34] active:scale-95">
            <CaretRight size={20} weight="bold" aria-hidden />
          </button>
        </div>
      </Container>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:scroll-px-[max(24px,calc((100vw-1232px)/2))] md:px-[max(24px,calc((100vw-1232px)/2))]"
      >
        {items.map((p) => (
          <div key={p.slug} className="w-[72%] flex-none snap-start sm:w-[44%] lg:w-[29%]">
            <ProductCard product={p} ratio="aspect-square" blurb={p.category} />
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Categories */
const categoryLook = {
  Totes: { kicker: 'Everyday', photo: photos.categoryTotes, slot: 'categoryTotes' },
  Slings: { kicker: 'Hands-free', photo: photos.categorySlings, slot: 'categorySlings' },
  Clutches: { kicker: 'Evenings', photo: photos.categoryClutches, slot: 'categoryClutches' },
  'Mini bags': { kicker: 'Just the', photo: photos.categoryMini, slot: 'categoryMini' },
}

function Categories() {
  return (
    <section className="grid sm:grid-cols-2">
      {categories.map((cat) => {
        const look = categoryLook[cat]
        return (
          <Link
            key={cat}
            to={`/shop?style=${encodeURIComponent(cat)}`}
            className="group relative block aspect-[4/3] overflow-hidden bg-walnut"
          >
            <Photo
              src={look.photo}
              alt=""
              slot={look.slot}
              className="h-full w-full"
              imgClassName="transition duration-[1.2s] ease-soft group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-6 left-6 flex flex-col items-start gap-1 text-paper md:bottom-9 md:left-9">
              <span className="text-[15px] font-medium">{look.kicker}</span>
              <span className="font-poster text-[clamp(44px,5vw,72px)] uppercase">{cat}</span>
              <span className="mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-paper px-4 text-sm font-semibold text-walnut transition-[gap] group-hover:gap-2.5">
                Shop <ArrowRight size={14} weight="bold" aria-hidden />
              </span>
            </div>
          </Link>
        )
      })}
    </section>
  )
}

/* ------------------------------------------------------------- Approach */
const pillars = [
  { Icon: Scissors, title: 'Cut by hand', body: 'Every panel, every strap' },
  { Icon: Stack, title: 'Small batches', body: 'A few of each, never piles' },
  { Icon: Package, title: 'Packed with care', body: 'Wrapped, boxed, tracked' },
  { Icon: Heart, title: 'Made for you', body: 'Your colour, on request' },
]

function Approach() {
  return (
    <section className="flex flex-col items-center px-5 pb-28 pt-28 text-center md:pt-36">
      <Reveal className="flex flex-col items-center gap-3">
        <p className="text-[15px] text-muted">Our approach</p>
        <h2 className="font-display text-[clamp(40px,5vw,68px)] font-bold leading-none tracking-[-0.035em]">Slow &amp; sturdy</h2>
      </Reveal>
      <Reveal delay={0.1} className="my-12 w-full max-w-[1000px]">
        <Photo src={photos.approach} alt="A bag panel being stitched on a sewing machine" slot="approach" className="aspect-[16/10] w-full rounded-[32px]" />
      </Reveal>
      <div className="grid w-full max-w-[1000px] grid-cols-2 gap-3 text-left md:grid-cols-4">
        {pillars.map(({ Icon, title, body }, n) => (
          <Reveal key={title} delay={n * 0.06} className="flex flex-col gap-4 rounded-[20px] bg-surface p-5">
            <Icon size={28} className="text-clay" aria-hidden />
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-[15px] text-muted">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ FAQ */
const faqs = [
  { q: 'How do I place an order?', a: 'Message us on WhatsApp or Instagram with the bag and colour you like. We confirm the price and delivery date before we start.' },
  { q: 'How long does a bag take?', a: '[Making time] for made-to-order pieces, plus [delivery time] for shipping.' },
  { q: 'Can I ask for a different colour?', a: 'Usually, yes. Send us the bag and the colour you have in mind and we will tell you what is possible.' },
  { q: 'Where do you deliver?', a: '[Delivery areas and shipping charges].' },
  { q: 'How do I pay?', a: '[Payment methods, for example UPI or bank transfer], shared once your order is confirmed.' },
  { q: 'Can I return or exchange a bag?', a: '[Your return and exchange policy].' },
]

function Faq() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()
  return (
    <section className="flex flex-col items-center px-5 pb-32 text-center">
      <p className="text-[15px] text-muted">Ask us</p>
      <h2 className="mt-3 font-display text-[clamp(40px,5vw,68px)] font-bold leading-none tracking-[-0.035em]">Questions, answered.</h2>
      <div className="mt-12 flex w-full max-w-[620px] flex-col gap-2.5 text-left">
        {faqs.map((f, n) => {
          const isOpen = n === open
          return (
            <div key={f.q} className="rounded-[18px] bg-surface">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`hfaq-${n}`}
                onClick={() => setOpen(isOpen ? -1 : n)}
                className="flex min-h-16 w-full cursor-pointer items-center gap-4 px-4 py-3 text-left font-semibold"
              >
                <span className={`flex size-10 flex-none items-center justify-center rounded-xl transition-colors ${isOpen ? 'bg-sand' : 'bg-tint-3'}`}>
                  <BagMark fill={isOpen ? '#FBF8F4' : '#D4A574'} className="w-5" />
                </span>
                {f.q}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`hfaq-${n}`}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pl-[72px] pr-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <NewCollection />
      <Delivery />
      <ProofBand />
      <BestSellers />
      <Categories />
      <Approach />
      <Faq />
    </>
  )
}
