import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
export const ease = [0.22, 1, 0.36, 1]
export const usePage = (title) => useEffect(() => { document.title = title }, [title])
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>)
export const Words = ({ text, className = '', delay = 0, as: Tag = 'h1' }) => {
  const M = motion[Tag]
  return (<M className={className} aria-label={text}>
    {text.split(' ').map((w, i) => (<span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.08em]">
      <motion.span className={'inline-block ' + (w.startsWith('*') ? 'red-text' : '')} initial={{ y: '110%' }} animate={{ y: 0 }}
        transition={{ duration: 1, delay: delay + i * 0.09, ease }}>{w.replace('*', '')}&nbsp;</motion.span></span>))}
  </M>)
}
export const Btn = ({ to, href, children, variant = 'solid', ...p }) => {
  const c = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.04] active:scale-95 ' +
    (variant === 'solid' ? 'bg-brand text-white shadow-[0_0_30px_-4px_rgba(229,9,20,.7)] hover:shadow-[0_0_50px_0_rgba(229,9,20,.8)]' : 'glass text-white hover:border-brand/60')
  return to ? <Link to={to} className={c} {...p}>{children}</Link> : <a href={href} target="_blank" rel="noreferrer" className={c} {...p}>{children}</a>
}
export const Ambient = ({ n = 22 }) => {
  const dots = useMemo(() => Array.from({ length: n }, () => ({ x: Math.random() * 100, y: Math.random() * 100, s: 2 + Math.random() * 3, d: 6 + Math.random() * 8 })), [n])
  return (<div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
    <div className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-brand/25 blur-[140px]" style={{ animation: 'drift 14s ease-in-out infinite' }} />
    <div className="absolute -bottom-52 -right-40 h-[36rem] w-[36rem] rounded-full bg-[#7a0008]/40 blur-[150px]" style={{ animation: 'drift 18s ease-in-out infinite reverse' }} />
    {dots.map((p, i) => (<motion.span key={i} className="absolute rounded-full bg-brand shadow-[0_0_12px_3px_rgba(229,9,20,.7)]"
      style={{ left: p.x + '%', top: p.y + '%', width: p.s, height: p.s }} animate={{ y: [0, -50, 0], opacity: [0.1, 0.9, 0.1] }}
      transition={{ duration: p.d, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} />))}
  </div>)
}
export const SectionHead = ({ kicker, title, text }) => (
  <Reveal className="mx-auto mb-14 max-w-3xl text-center">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[.3em] text-brand">{kicker}</p>
    <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">{title}</h2>
    {text && <p className="mt-5 text-lg text-white/60">{text}</p>}
  </Reveal>)
