import icon from '../assets/icon.svg'
import { ButtonLink, Container, Photo, Reveal, SectionTitle } from '../components/ui.jsx'
import { photos } from '../data/images.js'

const values = [
  { title: 'Made by hand', body: 'Each bag is cut, stitched and finished by one pair of hands. Small marks of the making stay in, on purpose.' },
  { title: 'Small batches', body: 'We make a few of each design at a time, so pieces stay special and nothing sits unsold in a warehouse.' },
  { title: 'Made for you', body: 'Want a different colour or a longer strap? Message us. Most bags can be made to order.' },
]

const process = [
  { alt: 'Cutting the fabric', src: photos.aboutCutting, slot: 'aboutCutting', offset: '' },
  { alt: 'Threads ready for stitching', src: photos.aboutStitching, slot: 'aboutStitching', offset: 'sm:mt-12' },
  { alt: 'Finishing a leather piece', src: photos.aboutFinished, slot: 'aboutFinished', offset: '' },
]

export default function About() {
  return (
    <>
      <Container className="flex flex-col gap-10 pb-24 pt-16 md:flex-row md:items-end md:gap-16">
        <Reveal className="flex flex-col gap-6 md:flex-[1.3]">
          <h1 className="font-display text-[clamp(42px,5vw,72px)] font-bold leading-[1.02] tracking-[-0.03em]">
            Every bag starts as a sketch on paper.
          </h1>
          <p className="max-w-[32em] text-[19px] leading-relaxed text-muted">
            SS Handmade is a small studio making handbags for women by hand. [Founder name] cuts, stitches and finishes every piece, so no two are quite the same.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="aspect-[3/4] max-h-[520px] overflow-hidden rounded-[32px] md:flex-1">
          <Photo src={photos.aboutMaker} alt="The maker at the worktable" slot="aboutMaker" className="h-full w-full" />
        </Reveal>
      </Container>

      <Container className="pb-26">
        <Reveal className="flex flex-col items-center gap-10 rounded-[32px] bg-surface p-7 md:flex-row md:gap-18 md:p-[clamp(28px,5vw,72px)]">
          <div className="flex aspect-square w-full max-w-[320px] flex-none items-center justify-center rounded-[28px] bg-paper">
            <img src={icon} alt="The SS Handmade mark: a hand-drawn bag whose clasp is a closed eye" className="w-[62%]" />
          </div>
          <div className="flex flex-col gap-4.5">
            <SectionTitle className="text-[clamp(30px,3.2vw,46px)]!">Our mark is a bag with a sleepy eye.</SectionTitle>
            <p className="max-w-[34em] text-lg leading-relaxed text-muted">
              The clasp is drawn as a closed eyelid, its lid curving down with short lashes, sketched in a thick, wobbly line. It is a small reminder that everything here is drawn and made by hand.
            </p>
          </div>
        </Reveal>
      </Container>

      <Container className="pb-26">
        <SectionTitle className="mb-10">What we care about</SectionTitle>
        <div>
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05} className="flex flex-col gap-3 border-t border-line py-8 md:flex-row md:gap-12">
              <h3 className="font-display text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.02em] md:flex-1">{v.title}</h3>
              <p className="text-lg leading-relaxed text-muted md:flex-[1.4]">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      <Container className="grid gap-4 pb-26 sm:grid-cols-3">
        {process.map((p, i) => (
          <Reveal key={p.alt} delay={i * 0.08} className={`aspect-[4/5] overflow-hidden rounded-[28px] ${p.offset}`}>
            <Photo src={p.src} alt={p.alt} slot={p.slot} className="h-full w-full" />
          </Reveal>
        ))}
      </Container>

      <Container className="flex flex-col items-center gap-6 pb-28 text-center">
        <SectionTitle className="text-[clamp(32px,3.6vw,52px)]!">Found a bag you like?</SectionTitle>
        <ButtonLink to="/shop">Shop the bags</ButtonLink>
      </Container>
    </>
  )
}
