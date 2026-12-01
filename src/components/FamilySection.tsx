import { motion } from 'framer-motion'
import { Flower2, Heart, Sparkles } from 'lucide-react'

const grandparents = [
  {
    name: 'Mr. Jagdeesh Prasad Gupta',
    partner: 'Late Mrs. Vimla Devi Gupta',
    memory: true,
  },
  { name: 'Mr. M.L. Gupta', partner: 'Mrs. Usha Gupta' },
  { name: 'Mr. R.K. Gupta', partner: 'Mrs. Sudha Gupta' },
]

const familyElders = [
  { role: 'Tauji & Taiji', name: 'Mr. Ram Kumar Gupta', partner: 'Mrs. Ranju Gupta' },
  { role: 'Tauji & Taiji', name: 'Mr. Kamal Kumar Gupta', partner: 'Mrs. Kiran Gupta' },
]

function NameCard({ name, partner, memory = false }: {
  name: string
  partner: string
  memory?: boolean
}) {
  return (
    <div className="family-name-card relative flex min-h-32 flex-col items-center justify-center rounded-2xl border border-gold/40 bg-white/75 px-4 py-6 text-center shadow-[0_12px_35px_-28px_rgba(73,54,45,0.65)]">
      <span className="mb-3 h-px w-10 bg-gold/80" />
      <p className="font-serif text-xl leading-snug text-maroon sm:text-2xl">{name}</p>
      <p className={`mt-1 font-serif text-lg leading-snug sm:text-xl ${memory ? 'italic text-brown/65' : 'text-brown'}`}>
        {partner}
      </p>
      {memory && <p className="mt-2 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-gold">Forever in our hearts</p>}
    </div>
  )
}

export default function FamilySection() {
  return (
    <section id="family" aria-labelledby="family-title" className="relative overflow-hidden bg-[#F4F0E7] text-brown">
      <div className="pointer-events-none absolute -left-16 top-16 text-[#9BA58D]/20">
        <Flower2 size={210} strokeWidth={0.7} />
      </div>
      <div className="pointer-events-none absolute -right-16 bottom-10 rotate-12 text-[#9BA58D]/20">
        <Flower2 size={230} strokeWidth={0.7} />
      </div>

      <div className="section-pad relative mx-auto max-w-5xl">
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-4 flex items-center justify-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold/70" />
            <Sparkles size={17} strokeWidth={1.4} />
            <span className="h-px w-10 bg-gold/70" />
          </div>
          <p className="eyebrow !text-[#8C795B]">The roots of our happiness</p>
          <h2 id="family-title" className="mt-3 font-serif text-4xl font-medium text-maroon sm:text-6xl">
            Our Family, Our Blessings
          </h2>
          <p className="mt-4 font-serif text-xl italic leading-relaxed text-brown/75 sm:text-2xl">
            Every beautiful beginning is held by the love, values and blessings of family.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/70" />
            <p className="eyebrow !text-[#8C795B]">Our beloved grandparents</p>
            <span className="h-px w-8 bg-gold/70" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {grandparents.map((person) => (
              <NameCard key={person.name} {...person} />
            ))}
          </div>
        </motion.div>

        <div className="my-12 flex items-center justify-center gap-3 text-gold">
          <span className="h-px w-16 bg-gold/60" />
          <Heart size={17} fill="currentColor" strokeWidth={1} />
          <span className="h-px w-16 bg-gold/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/70" />
            <p className="eyebrow !text-[#8C795B]">With love and guidance</p>
            <span className="h-px w-8 bg-gold/70" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {familyElders.map((person) => (
              <div key={person.name} className="rounded-2xl border border-gold/35 bg-[#E9E9DE]/80 px-5 py-6 text-center">
                <p className="mb-2 font-sans text-[0.65rem] font-medium uppercase tracking-[0.25em] text-[#8C795B]">{person.role}</p>
                <p className="font-serif text-xl text-maroon sm:text-2xl">{person.name}</p>
                <p className="mt-1 font-serif text-lg text-brown sm:text-xl">{person.partner}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mx-auto mt-12 max-w-2xl"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/60 bg-gradient-to-br from-[#65745D] to-[#465641] px-6 py-9 text-center text-ivory shadow-royal sm:px-10 sm:py-11">
            <Flower2 className="pointer-events-none absolute -left-8 -top-8 text-white/10" size={150} strokeWidth={0.8} />
            <Flower2 className="pointer-events-none absolute -bottom-10 -right-8 rotate-45 text-white/10" size={160} strokeWidth={0.8} />
            <p className="relative font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-gold-soft">Priyanshi’s Dad &amp; Mom</p>
            <h3 className="relative mt-4 font-serif text-3xl font-medium text-ivory sm:text-4xl">Mr. Ajay Gupta</h3>
            <p className="relative my-1 font-script text-3xl text-gold-soft">&amp;</p>
            <h3 className="relative font-serif text-3xl font-medium text-ivory sm:text-4xl">Mrs. Neelam Gupta</h3>
            <p className="relative mx-auto mt-5 max-w-md font-serif text-lg italic leading-relaxed text-ivory/85 sm:text-xl">
              With their endless love, care and blessings, a beautiful new chapter begins.
            </p>
          </div>
        </motion.div>

        <p className="mt-10 text-center font-script text-3xl text-[#8C795B] sm:text-4xl">With gratitude, The Gupta Family</p>
      </div>
    </section>
  )
}
