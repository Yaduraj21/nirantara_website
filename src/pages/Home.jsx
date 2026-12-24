import { motion } from 'framer-motion'
import { Sparkles, Globe2, Rocket, Music2, Mic2, PartyPopper, Star } from 'lucide-react'
import { Ambient, Btn, Reveal, SectionHead, Words, usePage } from '../ui'
import { VoxCard } from '../VoxCard'
import logo from '../assets/nirantara-logo.png'
const mission = [[Sparkles, 'Empower Talent', 'We give emerging artists, performers and creators the stage, guidance and confidence to grow.'],
  [Globe2, 'Celebrate Culture', 'We keep Indian art and tradition alive — through festivals, performances and community programs.'],
  [Rocket, 'Create Opportunities', 'We open doors: platforms, audiences and collaborations that turn passion into possibility.']]
const what = [[Star, 'Dance', 'Classical to contemporary — performances and platforms for dancers of every style.'],
  [Mic2, 'Music & Singing', 'Live singing and music programs that give new voices a real audience.'],
  [PartyPopper, 'Cultural Events', 'Festivals and community programs that bring people together.'],
  [Music2, 'Artist Showcases', 'Talent showcases that put emerging creators in the spotlight.']]
export default function Home() {
  usePage('Nirantara Global Foundation — Where Culture Meets Opportunity')
  return (<>
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32">
      <Ambient n={30} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }} className="mb-6 text-xs font-semibold uppercase tracking-[.35em] text-brand">Nirantara Global Foundation</motion.p>
          <Words text="Where Culture Meets *Opportunity." className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl" delay={.3} />
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: .8 }} className="mt-7 max-w-xl text-lg text-white/65">Empowering talent. Celebrating culture. Creating opportunities.</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .8 }} className="mt-10 flex flex-wrap gap-4">
            <Btn to="/events">Explore Events</Btn><Btn to="/contact" variant="glass">Contact Us</Btn></motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .6, duration: 1.2, ease: [.22, 1, .36, 1] }} className="mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm">
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="glass rounded-full p-3 shadow-[0_0_120px_-10px_rgba(229,9,20,.55)]">
            <img src={logo} alt="Nirantara Global Foundation — Art, Culture, Education, Talent, Social Welfare" className="aspect-square w-full rounded-full object-cover" /></motion.div></motion.div>
      </div>
    </section>

    <section className="relative px-6 py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[.3em] text-brand">About the Foundation</p>
        <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">A stage for every <span className="red-text">story</span>.</h2></Reveal>
      <Reveal delay={.15}><p className="text-lg leading-relaxed text-white/65">Nirantara Global Foundation is a non-profit that brings artists, performers and communities together. Our mission is to uplift cultural talent, support artists at every stage, and build platforms for dance, music, singing and other creative expression — celebrating Indian culture while giving the next generation of creators a place to be seen.</p></Reveal>
    </div></section>

    <section className="relative px-6 py-24"><SectionHead kicker="Our Mission" title="Built on three promises" />
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">{mission.map(([I, t, d], i) => (
        <Reveal key={t} delay={i * .12}><div className="glass glass-hover h-full rounded-3xl p-8"><span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand"><I /></span>
          <h3 className="font-display text-2xl font-semibold">{t}</h3><p className="mt-3 text-white/60">{d}</p></div></Reveal>))}</div></section>

    <section className="relative px-6 py-24"><SectionHead kicker="What We Do" title="Creativity in every form" text="From the dance floor to the live stage, we create space for culture to thrive." />
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">{what.map(([I, t, d], i) => (
        <Reveal key={t} delay={(i % 2) * .12}><div className="glass glass-hover group relative overflow-hidden rounded-3xl p-8 md:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/20 blur-3xl transition-all duration-500 group-hover:scale-150" aria-hidden />
          <I className="relative text-brand" size={34} /><h3 className="relative mt-6 font-display text-2xl font-semibold">{t}</h3><p className="relative mt-2 text-white/60">{d}</p></div></Reveal>))}</div></section>

    <section className="relative px-6 py-24"><SectionHead kicker="Featured Event" title="Up next: VOX" />
      <Reveal className="mx-auto max-w-6xl"><VoxCard /></Reveal></section>
  </>)
}
