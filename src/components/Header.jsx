import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { List, X, WhatsappLogo } from '@phosphor-icons/react'
import logo from '../assets/logo.svg'
import { ButtonLink } from './ui.jsx'
import { whatsappLink, instagramLink } from '../data/site.js'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
]

const pill =
  'rounded-full border border-white/70 bg-white/75 shadow-[0_8px_30px_-12px_rgba(92,74,66,0.35)] backdrop-blur-xl'

/** Floating pill navigation, centred at the top of every page. */
export default function Header() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  // The menu remembers the page it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <div className="pointer-events-auto relative w-full max-w-[420px] md:w-auto md:max-w-none">
        <nav aria-label="Main" className={`${pill} flex items-center justify-between gap-1 py-1.5 pl-2 pr-1.5 md:justify-start`}>
          <Link to="/" aria-label="SS Handmade home" className="flex min-h-10 items-center rounded-full px-2.5 transition-colors hover:bg-tint-1 md:mr-2">
            <img src={logo} alt="SS Handmade" className="h-8 w-auto" />
          </Link>

          <div className="hidden items-center md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `inline-flex min-h-10 items-center rounded-full px-3.5 text-[15px] transition-colors duration-300 ${
                    isActive ? 'bg-walnut font-semibold text-paper' : 'font-medium hover:bg-tint-1'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <ButtonLink to={whatsappLink()} variant="outline" className="ml-1.5 min-h-10! gap-2! border-none! bg-tint-1 px-4! text-[15px]! hover:bg-tint-2!">
              <WhatsappLogo size={17} aria-hidden />
              Order
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 active:scale-95 md:hidden ${
              open ? 'bg-walnut text-paper' : 'bg-tint-1 text-walnut'
            }`}
          >
            {open ? <X size={19} weight="bold" aria-hidden /> : <List size={21} weight="bold" aria-hidden />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full mt-2 origin-top rounded-[28px] border border-white/70 bg-white/90 p-3 shadow-[0_20px_50px_-20px_rgba(92,74,66,0.45)] backdrop-blur-xl md:hidden"
            >
              <ul>
                {[{ to: '/', label: 'Home', end: true }, ...links].map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className={({ isActive }) =>
                        `flex min-h-14 items-center rounded-2xl px-4 font-poster text-[30px] uppercase leading-none ${
                          isActive ? 'bg-tint-1' : 'hover:bg-surface'
                        }`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <ButtonLink to={whatsappLink()} className="min-h-12 px-4 text-[15px]">
                  <WhatsappLogo size={17} aria-hidden />
                  WhatsApp
                </ButtonLink>
                <ButtonLink to={instagramLink()} variant="outline" className="min-h-12 px-4 text-[15px]">
                  Instagram
                </ButtonLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
