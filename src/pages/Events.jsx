import { Ambient, Reveal, Words, usePage } from '../ui'
import { VoxCard } from '../VoxCard'
export default function Events() {
  usePage('Events — Nirantara Global Foundation')
  return (<section className="relative min-h-screen overflow-hidden px-6 pb-28 pt-40"><Ambient n={18} />
    <div className="relative mx-auto max-w-6xl">
      <Words text="Experiences That Bring People *Together." className="max-w-4xl font-display text-5xl font-bold leading-[1.05] md:text-7xl" />
      <Reveal delay={.4}><p className="mt-7 max-w-2xl text-lg text-white/60">Discover the events, performances, and cultural experiences powered by Nirantara Global Foundation.</p></Reveal>
      <Reveal className="mt-16"><VoxCard big /></Reveal>
      <Reveal className="mt-8"><div className="glass rounded-3xl p-8 text-center"><p className="font-display text-xl font-semibold">More experiences are on the way.</p>
        <p className="mt-2 text-white/50">New events will be announced here.</p></div></Reveal>
    </div></section>)
}
