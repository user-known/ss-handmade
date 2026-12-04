import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShowSlots } from './useShowSlots.js'
import { motion, useReducedMotion } from 'motion/react'
import icon from '../assets/icon.svg'

/* Shape rule: buttons are full pills, photos and panels are rounded-3xl/4xl,
   form fields are rounded-2xl. */

const buttonBase =
  'inline-flex min-h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-base font-semibold transition duration-300 ease-soft active:scale-[0.98]'

const variants = {
  primary: 'bg-walnut text-paper hover:bg-[#4a3b34]',
  outline: 'border-[1.5px] border-walnut text-walnut hover:bg-surface',
  light: 'bg-paper text-walnut hover:bg-tint-1',
}

/** A button-styled link. Internal paths use the router; anything else opens in a new tab. */
export function ButtonLink({ to, variant = 'primary', className = '', children, ...rest }) {
  const cls = `${buttonBase} ${variants[variant]} ${className}`
  if (to.startsWith('/')) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  const external = to.startsWith('http')
  return (
    <a href={to} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}

export function Button({ variant = 'primary', className = '', ...rest }) {
  return <button className={`${buttonBase} ${variants[variant]} cursor-pointer ${className}`} {...rest} />
}

/** Small label naming a photo slot, shown only in ?slots mode. */
export function SlotLabel({ name }) {
  return (
    <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-md bg-walnut/90 px-2 py-1 font-mono text-[11px] font-medium text-paper">
      {name}
    </span>
  )
}

/**
 * Product / lifestyle photo. Shows the image when there is one, otherwise a
 * brand-tinted placeholder with the bag mark, so layouts hold their shape.
 * `slot` is the photo's name in src/data/images.js.
 */
export function Photo({ src, alt, tone = 'bg-tint-1', className = '', imgClassName = '', iconSize = 'w-[30%]', slot, eager = false, transparent = false }) {
  const showSlots = useShowSlots()
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden ${transparent ? 'bg-transparent' : 'bg-tint-1'} ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${transparent ? 'object-contain' : 'object-cover'} ${imgClassName}`}
        />
        {showSlots && slot && <SlotLabel name={slot} />}
      </div>
    )
  }
  // No photo yet, or it couldn't load: brand placeholder, labelled with its slot.
  return (
    <div role="img" aria-label={alt} className={`relative flex items-center justify-center overflow-hidden ${tone} ${className}`}>
      <img src={icon} alt="" className={`${iconSize} opacity-50`} />
      {slot && <SlotLabel name={slot} />}
    </div>
  )
}

/** Fades content up once as it scrolls into view. Static under reduced motion. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  )
}

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-6 ${className}`}>{children}</div>
}

export function SectionTitle({ as: Tag = 'h2', className = '', children }) {
  return (
    <Tag className={`font-display text-[clamp(30px,3vw,42px)] font-semibold leading-[1.08] tracking-[-0.02em] ${className}`}>
      {children}
    </Tag>
  )
}
