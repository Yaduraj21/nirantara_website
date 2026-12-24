import { motion } from 'framer-motion'
import { Mic2, Zap } from 'lucide-react'
import { Instagram } from '../icons'
import { Ambient, Btn, Reveal, usePage } from '../ui'
import { VoxLogo } from '../VoxCard'
import { CONTACT } from '../config'
const Bars = () => (<div className="flex h-40 items-center justify-center gap-1 sm:gap-1.5" aria-hidden>
  {Array.from({ length: 56 }, (_, i) => <motion.span key={i} className="w-1 rounded-full bg-gradient-to-t from-[#7a0008] to-brand sm:w-1.5" style={{ height: 30 + Math.abs(Math.sin(i * .6)) * 110 }}
    animate={{ scaleY: [.2, 1, .3, .85, .2] }} transition={{ duration: 2 + (i % 7) * .25, repeat: Infinity, ease: 'easeInOut', delay: i * .04 }} />)}</div>)
export default function Vox() {
  usePage('VOX — Voice of Excellence | Coming Soon — Nirantara Global Foundation')
  return (<>
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-32 text-center">
      <Ambient n={40} />
      {[0, 1, 2].map(i => <motion.div key={i} aria-hidden className="pointer-events-none absolute h-px w-1/2 bg-gradient-to-r from-transparent via-brand to-transparent" style={{ top: 25 + i * 22 + '%' }}
        animate={{ x: ['-120%', '260%'], opacity: [0, 1, 0] }} transition={{ duration: 5 + i, repeat: Infinity, delay: i * 1.7, ease: 'easeInOut' }} />)}
      <div className="relative w-full max-w-3xl">
        <motion.div initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}><VoxLogo /></motion.div>
        <h1 className="sr-only">VOX — Voice of Excellence</h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6, duration: .9 }} className="font-display text-xl tracking-wide text-white/80 sm:text-2xl">Feel the Sound. Experience the Energy.</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10">
          <motion.p animate={{ textShadow: ['0 0 10px rgba(229,9,20,.4)', '0 0 45px rgba(229,9,20,1)', '0 0 10px rgba(229,9,20,.4)'], scale: [1, 1.04, 1] }} transition={{ duration: 2.4, repeat: Infinity }}
            className="font-display text-4xl font-bold tracking-[.25em] text-brand sm:text-6xl">COMING SOON</motion.p></motion.div>
      </div>
      <div className="relative mt-12 w-full max-w-3xl"><Bars /></div>
    </section>
    <section className="relative px-6 py-24"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
      <Reveal><div className="glass h-full rounded-3xl p-10"><Mic2 className="text-brand" size={32} /><h2 className="mt-6 font-display text-3xl font-bold">What is VOX?</h2>
        <p className="mt-4 text-white/60">VOX — Voice of Excellence — is a music experience organized under Nirantara Global Foundation. It is built to celebrate singers, musicians and performers, and to give powerful new voices the stage they deserve.</p></div></Reveal>
      <Reveal delay={.15}><div className="glass h-full rounded-3xl p-10"><Zap className="text-brand" size={32} /><h2 className="mt-6 font-display text-3xl font-bold">The Sound Is Building</h2>
        <p className="mt-4 text-white/60">Something big is taking shape — a night of raw talent, live energy and unforgettable moments. Details will be announced soon. Stay tuned.</p></div></Reveal></div></section>
    <section className="relative overflow-hidden px-6 py-32 text-center"><Ambient n={14} />
      <Reveal className="relative mx-auto max-w-3xl"><h2 className="font-display text-4xl font-bold sm:text-6xl">Something <span className="red-text">Extraordinary</span> Is Coming</h2>
        <p className="mx-auto mt-6 max-w-xl text-white/60">Follow Nirantara Global Foundation to be first to know when VOX is revealed.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4"><Btn href={CONTACT.instagram}><Instagram size={18} />Follow on Instagram</Btn><Btn to="/events" variant="glass">Back to Events</Btn></div></Reveal></section>
  </>)
}
