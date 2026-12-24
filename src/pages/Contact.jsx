import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react'
import { Instagram, Facebook, Youtube } from '../icons'
import { Ambient, Reveal, Words, usePage } from '../ui'
import { CONTACT } from '../config'
const empty = { name: '', email: '', subject: '', message: '' }
const validate = (v) => { const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e }
const Field = ({ id, label, error, area, ...p }) => (<div><label htmlFor={id} className="mb-2 block text-sm text-white/70">{label}</label>
  {area ? <textarea id={id} rows={5} {...p} aria-invalid={!!error} aria-describedby={error ? id + '-e' : undefined} className="input" />
    : <input id={id} {...p} aria-invalid={!!error} aria-describedby={error ? id + '-e' : undefined} className="input" />}
  {error && <p id={id + '-e'} role="alert" className="mt-1.5 text-sm text-red-400">{error}</p>}</div>)
export default function Contact() {
  usePage('Contact — Nirantara Global Foundation')
  const [v, setV] = useState(empty); const [err, setErr] = useState({}); const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const submit = (e) => { e.preventDefault(); const er = validate(v); setErr(er)
    if (Object.keys(er).length) return setStatus('error')
    // No backend is connected: hand the message to the visitor's email app instead of pretending it was sent.
    const body = encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`)
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(v.subject)}&body=${body}`
    setStatus('ready') }
  return (<section className="relative min-h-screen overflow-hidden px-6 pb-28 pt-40"><Ambient n={16} />
    <style>{`.input{width:100%;border-radius:1rem;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);padding:.9rem 1.1rem;color:#fff;transition:.3s}.input:focus{outline:none;border-color:#E50914;box-shadow:0 0 0 3px rgba(229,9,20,.25)}.input[aria-invalid=true]{border-color:#f87171}`}</style>
    <div className="relative mx-auto max-w-6xl">
      <Words text="Let's Create Something *Extraordinary." className="max-w-4xl font-display text-5xl font-bold leading-[1.05] md:text-7xl" />
      <div className="mt-16 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal><form onSubmit={submit} noValidate className="glass space-y-5 rounded-3xl p-8 md:p-10">
          <div className="grid gap-5 sm:grid-cols-2"><Field id="name" label="Name" value={v.name} onChange={set('name')} error={err.name} autoComplete="name" />
            <Field id="email" label="Email" type="email" value={v.email} onChange={set('email')} error={err.email} autoComplete="email" /></div>
          <Field id="subject" label="Subject" value={v.subject} onChange={set('subject')} error={err.subject} />
          <Field id="message" label="Message" area value={v.message} onChange={set('message')} error={err.message} />
          <button type="submit" className="w-full rounded-full bg-brand px-8 py-4 font-semibold shadow-[0_0_30px_-4px_rgba(229,9,20,.7)] transition hover:scale-[1.02] active:scale-95 sm:w-auto">Send Message</button>
          <AnimatePresence mode="wait">
            {status === 'error' && <motion.p key="e" role="alert" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-red-400"><AlertCircle size={18} />Please fix the highlighted fields.</motion.p>}
            {status === 'ready' && <motion.p key="r" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-emerald-400"><CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              <span>Your email app should open with your message ready. This site has no backend connected yet, so the message is not sent until you send it from your email app — or write to {CONTACT.email}.</span></motion.p>}
          </AnimatePresence></form></Reveal>
        <Reveal delay={.15}><div className="glass space-y-6 rounded-3xl p-8 md:p-10">
          {[[Mail, 'Email', CONTACT.email], [Phone, 'Phone', CONTACT.phone], [MapPin, 'Location', CONTACT.location]].map(([I, l, t]) => (
            <div key={l} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand"><I size={20} /></span>
              <div><p className="text-xs uppercase tracking-[.2em] text-white/40">{l}</p><p className="mt-0.5">{t}</p></div></div>))}
          <div className="border-t border-white/10 pt-6"><p className="mb-3 text-xs uppercase tracking-[.2em] text-white/40">Follow us</p>
            <div className="flex gap-3">{[[Instagram, CONTACT.instagram, 'Instagram'], [Facebook, CONTACT.facebook, 'Facebook'], [Youtube, CONTACT.youtube, 'YouTube']].map(([I, h, n]) =>
              <a key={n} href={h} target="_blank" rel="noreferrer" aria-label={n} className="glass grid h-11 w-11 place-items-center rounded-full transition hover:border-brand hover:text-brand"><I size={18} /></a>)}</div></div>
        </div></Reveal></div></div></section>)
}
