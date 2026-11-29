import { CornerFloral, GoldDivider } from './Ornaments'
import { weddingConfig } from '../data/weddingConfig'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-maroon px-5 py-16 text-center text-ivory">
      <CornerFloral className="pointer-events-none absolute left-0 top-0 h-28 w-28 opacity-60" />
      <CornerFloral className="pointer-events-none absolute right-0 top-0 h-28 w-28 -scale-x-100 opacity-60" />

      <p className="relative font-serif text-2xl italic text-gold-soft">With Love,</p>
      <p className="relative mt-2 font-script text-5xl text-ivory sm:text-6xl">{weddingConfig.coupleNames}</p>
      <GoldDivider className="relative mx-auto my-5 h-8 w-52" />
      <p className="relative font-serif text-xl tracking-[0.2em]">{weddingConfig.dateRangeShort}</p>
      <p className="relative mt-10 font-sans text-sm tracking-wide text-ivory/80">Made with Love ❤️</p>
    </footer>
  )
}
