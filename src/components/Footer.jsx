import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import BagMark from './BagMark.jsx'
import logo from '../assets/logo.svg'
import { Container } from './ui.jsx'
import { site, whatsappLink, instagramLink } from '../data/site.js'

const year = new Date().getFullYear()
const linkCls = 'py-1 text-[15px] text-muted transition-colors hover:text-walnut'

/** Giant spaced wordmark with two bags and a stitched thread running through it. */
function Wordmark() {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden className="relative mx-auto max-w-[1280px] px-5 pt-20 md:px-6 md:pt-28">
      <p className="font-poster flex justify-between text-[clamp(52px,17vw,250px)] uppercase leading-[0.8] text-walnut">
        {'Handmade'.split('').map((ch, n) => (
          <span key={n}>{ch}</span>
        ))}
      </p>
      <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[22%] h-[78%] w-full">
        <motion.path
          d="M -20 210 C 140 40, 260 40, 330 170 S 520 290, 610 140 S 820 -10, 900 150 S 1080 260, 1220 90"
          fill="none"
          stroke="#D4A574"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="34 18"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
      </svg>
      <BagMark fill="#D4A574" className="absolute left-[9%] top-[14%] w-[clamp(60px,10vw,150px)] -rotate-12" />
      <BagMark fill="#A0826D" outline="#4a3b34" className="absolute bottom-[-6%] right-[6%] w-[clamp(60px,10vw,150px)] rotate-12" />
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="overflow-hidden">
      <Wordmark />
      <Container className="pb-8 pt-16">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="flex flex-col gap-1.5">
            <img src={logo} alt="SS Handmade" className="mb-2 h-14 w-auto self-start" />
            <p className="text-[15px] text-muted">Handmade handbags for women, stitched in small batches.</p>
          </div>
          <div className="grid grid-cols-3 gap-x-10 gap-y-6 sm:gap-x-16">
            <div className="flex flex-col">
              <p className="mb-1.5 text-[15px] font-semibold">Shop</p>
              <Link to="/shop" className={linkCls}>All bags</Link>
              <Link to="/shop?style=Totes" className={linkCls}>Totes</Link>
              <Link to="/shop?style=Slings" className={linkCls}>Slings</Link>
              <Link to="/shop?style=Clutches" className={linkCls}>Clutches</Link>
            </div>
            <div className="flex flex-col">
              <p className="mb-1.5 text-[15px] font-semibold">Studio</p>
              <Link to="/about" className={linkCls}>Our story</Link>
              <Link to="/contact" className={linkCls}>Contact</Link>
              <Link to="/contact" className={linkCls}>How to order</Link>
            </div>
            <div className="flex flex-col">
              <p className="mb-1.5 text-[15px] font-semibold">Follow</p>
              <a href={instagramLink()} target="_blank" rel="noreferrer" className={linkCls}>Instagram</a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className={linkCls}>WhatsApp</a>
              <a href={`mailto:${site.email}`} className={linkCls}>Email</a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 text-sm text-muted">
          <span>© {year} SS Handmade</span>
          <span>Made by hand, one bag at a time.</span>
        </div>
      </Container>
    </footer>
  )
}
