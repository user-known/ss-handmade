import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, CheckCircle, Minus, Plus } from '@phosphor-icons/react'
import { Button, Container, SectionTitle } from '../components/ui.jsx'
import { products } from '../data/products.js'
import { site, whatsappLink, instagramLink } from '../data/site.js'

const channels = [
  { name: 'WhatsApp', detail: site.whatsappNumber ? `+${site.whatsappNumber}` : '+91 [your number]', href: whatsappLink() },
  { name: 'Instagram', detail: `@${site.instagramHandle}`, href: instagramLink() },
  { name: 'Email', detail: site.email, href: `mailto:${site.email}` },
]

const faqs = [
  { q: 'How do I place an order?', a: 'Message us on WhatsApp or Instagram with the bag and colour you like. We confirm the price and delivery date with you before we start.' },
  { q: 'How long does a bag take?', a: '[Making time] for made-to-order pieces, plus [delivery time] for shipping.' },
  { q: 'Where do you deliver?', a: '[Delivery areas and shipping charges].' },
  { q: 'How do I pay?', a: '[Payment methods, for example UPI or bank transfer], shared once your order is confirmed.' },
  { q: 'Can I return or exchange a bag?', a: '[Your return and exchange policy].' },
]

const field =
  'min-h-[50px] w-full rounded-2xl border-[1.5px] bg-paper px-4 text-base text-walnut transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-walnut'

function EnquiryForm() {
  const [values, setValues] = useState({ name: '', bag: 'Not sure yet', message: '' })
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)

  const errors = {
    name: !values.name.trim() && 'Please add your name.',
    message: !values.message.trim() && 'Tell us a little about what you would like.',
  }
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (errors.name || errors.message) return
    const text = `Hi SS Handmade! I'm ${values.name.trim()}.\nBag: ${values.bag}\n\n${values.message.trim()}`
    window.open(whatsappLink(text), '_blank', 'noreferrer')
    setSent(true)
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle size={56} weight="light" className="text-clay" aria-hidden />
        <h2 className="font-display text-[32px] font-semibold tracking-[-0.02em]">Thank you, {values.name.trim()}!</h2>
        <p className="text-[17px] leading-relaxed text-muted">
          WhatsApp has opened with your message ready. Just press send and we'll reply soon.
        </p>
        <Button variant="outline" onClick={() => { setSent(false); setTried(false); setValues({ name: '', bag: 'Not sure yet', message: '' }) }}>
          Send another message
        </Button>
      </div>
    )
  }

  const err = (k) => tried && errors[k]
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <h2 className="mb-1 font-display text-[28px] font-semibold tracking-[-0.02em]">Send an enquiry</h2>

      <div className="flex flex-col gap-2">
        <label htmlFor="f-name" className="text-[15px] font-semibold">Your name</label>
        <input id="f-name" type="text" autoComplete="name" value={values.name} onChange={set('name')}
          aria-invalid={!!err('name')} aria-describedby={err('name') ? 'e-name' : undefined}
          className={`${field} ${err('name') ? 'border-error' : 'border-field'}`} />
        {err('name') && <p id="e-name" className="text-sm text-error">{errors.name}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="f-bag" className="text-[15px] font-semibold">Which bag?</label>
        <select id="f-bag" value={values.bag} onChange={set('bag')} className={`${field} border-field px-3`}>
          <option>Not sure yet</option>
          {products.map((p) => <option key={p.slug}>{p.name}</option>)}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="f-msg" className="text-[15px] font-semibold">Message</label>
        <textarea id="f-msg" rows={4} value={values.message} onChange={set('message')}
          aria-invalid={!!err('message')} aria-describedby={err('message') ? 'e-msg' : 'h-msg'}
          className={`${field} resize-y py-3.5 leading-normal ${err('message') ? 'border-error' : 'border-field'}`} />
        {err('message')
          ? <p id="e-msg" className="text-sm text-error">{errors.message}</p>
          : <p id="h-msg" className="text-sm text-muted">Sending opens WhatsApp with your message ready to go.</p>}
      </div>

      <Button type="submit" className="self-start">Send on WhatsApp</Button>
    </form>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()
  return (
    <div>
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className="border-t border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-lg font-semibold"
              >
                {f.q}
                {isOpen ? <Minus size={20} aria-hidden /> : <Plus size={20} aria-hidden />}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="mb-5.5 max-w-[40em] text-[17px] leading-relaxed text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default function Contact() {
  return (
    <Container className="pb-26 pt-16">
      <section className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-18">
        <div className="flex flex-col gap-6 lg:flex-1">
          <h1 className="font-display text-[clamp(42px,4.8vw,68px)] font-bold leading-[1.02] tracking-[-0.03em]">
            Say hello, or place an order.
          </h1>
          <p className="max-w-[30em] text-lg leading-relaxed text-muted">
            The quickest way to order is a message. Send us the bag and colour you like and we'll take it from there.
          </p>
          <div className="mt-3">
            {channels.map((c) => (
              <a key={c.name} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="group flex items-center gap-4 border-t border-line py-5">
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className="text-[19px] font-semibold underline-offset-4 group-hover:underline">{c.name}</span>
                  <span className="text-[15px] text-muted">{c.detail}</span>
                </span>
                <ArrowUpRight size={22} aria-hidden className="transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] bg-surface p-6 md:p-11 lg:flex-1">
          <EnquiryForm />
        </div>
      </section>

      <section className="mt-28 flex flex-col gap-8 lg:flex-row lg:gap-18">
        <SectionTitle className="lg:flex-1">Good to know before you order</SectionTitle>
        <div className="lg:flex-[2]">
          <Faq />
        </div>
      </section>
    </Container>
  )
}
