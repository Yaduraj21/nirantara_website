import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import vox from './assets/vox-logo.png'
export const VoxLogo = ({ className = '' }) => (
  <img src={vox} alt="VOX — Voice of Excellence logo" className={`w-full object-cover ${className}`}
    style={{ aspectRatio: '1500/520', objectPosition: '50% 61%', maskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%,#000 55%,transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%,#000 55%,transparent 100%)' }} />)
export const VoxCard = ({ big }) => (
  <Link to="/events/vox" aria-label="Explore VOX — A Music Experience" className="group block">
    <motion.div whileHover={{ scale: 1.012 }} className="glass glass-hover relative overflow-hidden rounded-[2rem] p-8 md:p-12">
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/30 blur-[110px] transition-opacity group-hover:opacity-100" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 flex h-32 items-end justify-center gap-1.5 opacity-40" aria-hidden>
        {Array.from({ length: 40 }, (_, i) => <motion.span key={i} className="w-1.5 rounded-full bg-brand" style={{ height: 20 + Math.abs(Math.sin(i * 1.3)) * 70 }}
          animate={{ scaleY: [0.4, 1, 0.4] }} transition={{ duration: 1.6 + (i % 5) * 0.2, repeat: Infinity, delay: i * 0.05 }} />)}</div>
      <div className="relative grid items-center gap-8 md:grid-cols-2">
        <div><span className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/10 px-4 py-1.5 text-xs font-semibold tracking-[.25em] text-brand">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />COMING SOON</span>
          <h3 className={`mt-6 font-display font-bold leading-none ${big ? 'text-5xl md:text-7xl' : 'text-4xl md:text-5xl'}`}>VOX<span className="block text-xl font-medium tracking-[.2em] text-white/70 md:text-2xl">A MUSIC EXPERIENCE</span></h3>
          <p className="mt-5 max-w-md text-white/60">An upcoming music experience by Nirantara Global Foundation — where voices rise and talent takes the stage.</p>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold shadow-[0_0_30px_-4px_rgba(229,9,20,.7)] transition group-hover:gap-4">Explore VOX <ArrowUpRight size={18} /></span></div>
        <VoxLogo className="mb-8 md:mb-0" />
      </div>
    </motion.div>
  </Link>)
