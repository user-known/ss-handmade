import icon from '../assets/icon.svg'
import { ButtonLink, Container } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-28 text-center">
      <img src={icon} alt="" className="w-20 opacity-70" />
      <h1 className="font-display text-[clamp(36px,4vw,56px)] font-bold tracking-[-0.03em]">This page has wandered off.</h1>
      <p className="max-w-[28em] text-lg text-muted">The link may be old, or the bag may have sold out. The shop has everything that's available now.</p>
      <ButtonLink to="/shop">Shop the bags</ButtonLink>
    </Container>
  )
}
