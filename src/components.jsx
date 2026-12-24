import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Mail, Phone, MapPin } from 'lucide-react'
import { Instagram, Facebook, Youtube } from './icons'
import logo from './assets/nirantara-logo.png'
import { CONTACT } from './config'
const links = [['/', 'Home'], ['/events', 'Events'], ['/contact', 'Contact']]
export const Logo = ({ size = 'h-12 w-12' }) => (
  <span className={`${size} shrink-0 overflow-hidden rounded-full ring-1 ring-white/15 shadow-[0_0_24px_-4px_rgba(229,9,20,.6)]`}>
    <img src={logo} alt="Nirantara Global Foundation logo" className="h-full w-full object-cover" /></span>)
export const Nav = () => {
  const [open, setOpen] = useState(false)
  const cls = ({ isActive }) => `relative px-1 py-2 text-sm tracking-wide transition-colors ${isActive ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand' : 'text-white/60 hover:text-white'}`
  return (<header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
    <nav aria-label="Main" className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full bg-black/40 py-2 pl-2 pr-6">
      <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)} aria-label="Nirantara Global Foundation home">
        <Logo /><span className="hidden font-display text-sm font-semibold tracking-widest sm:block">NIRANTARA</span></Link>
      <div className="hidden items-center gap-9 md:flex">{links.map(([t, l]) => <NavLink key={t} to={t} end={t === '/'} className={cls}>{l}</NavLink>)}</div>
      <button className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    <AnimatePresence>{open && (<motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
      className="glass mx-auto mt-2 max-w-6xl rounded-3xl bg-black/70 p-6 md:hidden">
      {links.map(([t, l]) => <NavLink key={t} to={t} end={t === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block py-3 font-display text-2xl ${isActive ? 'text-brand' : 'text-white'}`}>{l}</NavLink>)}
    </motion.div>)}</AnimatePresence>
  </header>)
}
export const Footer = () => (
  <footer className="relative border-t border-white/10 bg-black/60 px-6 py-16">
    <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
      <div><div className="flex items-center gap-4"><Logo size="h-16 w-16" /><div><p className="font-display font-semibold tracking-widest">NIRANTARA</p><p className="text-xs tracking-[.25em] text-white/50">GLOBAL FOUNDATION</p></div></div>
        <p className="mt-5 max-w-xs text-sm text-white/50">Empowering Talent. Celebrating Culture.</p>
        <div className="mt-5 flex gap-3">{[[Instagram, CONTACT.instagram, 'Instagram'], [Facebook, CONTACT.facebook, 'Facebook'], [Youtube, CONTACT.youtube, 'YouTube']].map(([I, h, n]) =>
          <a key={n} href={h} target="_blank" rel="noreferrer" aria-label={n} className="glass grid h-10 w-10 place-items-center rounded-full transition hover:border-brand hover:text-brand"><I size={18} /></a>)}</div></div>
      <div><p className="mb-4 text-xs uppercase tracking-[.3em] text-brand">Explore</p>
        {[...links, ['/events/vox', 'VOX']].map(([t, l]) => <Link key={t} to={t} className="block py-1.5 text-white/60 transition hover:text-white">{l}</Link>)}</div>
      <div className="space-y-3 text-sm text-white/60"><p className="mb-4 text-xs uppercase tracking-[.3em] text-brand">Contact</p>
        <p className="flex gap-3"><Mail size={16} className="mt-0.5 text-brand" />{CONTACT.email}</p>
        <p className="flex gap-3"><Phone size={16} className="mt-0.5 text-brand" />{CONTACT.phone}</p>
        <p className="flex gap-3"><MapPin size={16} className="mt-0.5 text-brand" />{CONTACT.location}</p></div>
    </div>
    <p className="mt-14 text-center text-xs text-white/30">© {new Date().getFullYear()} Nirantara Global Foundation. All rights reserved.</p>
  </footer>)
