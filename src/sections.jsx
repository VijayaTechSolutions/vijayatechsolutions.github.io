import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  Globe,
  IndianRupee,
  Languages,
  LayoutDashboard,
  Lightbulb,
  Lock,
  Mail,
  MessageCircle,
  MousePointerClick,
  Phone,
  Rocket,
  Smartphone,
  UserCheck,
} from 'lucide-react'
import { CONTACT, waLink } from './config'
import markUrl from './assets/vijaya-mark.svg'
import billUrl from './assets/vaagabill.svg'
import valamUrl from './assets/valam360.svg'

const ease = [0.22, 1, 0.36, 1]

/* Below-the-fold reveals start dimmed, never invisible, so the page is readable at rest. */
const group = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } }
const item = {
  hidden: { opacity: 0.3, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}
/* Items inside an already-boxed container only fade, so they never sit outside their background mid-animation. */
const itemFade = {
  hidden: { opacity: 0.3 },
  show: { opacity: 1, transition: { duration: 0.6, ease } },
}
const inView = { once: true, amount: 0.2 }

function Reveal({ children, className }) {
  return (
    <motion.div className={className} variants={item} initial="hidden" whileInView="show" viewport={inView}>
      {children}
    </motion.div>
  )
}

function SectionHead({ id, eyebrow, title, sub, tone }) {
  return (
    <Reveal className={`sec-head ${tone || ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      <p className="sec-sub">{sub}</p>
    </Reveal>
  )
}

/* ---------------------------------------------------------------- Header */

function LangToggle({ lang, setLang }) {
  const opts = [
    { id: 'en', label: 'EN' },
    { id: 'ta', label: 'தமிழ்' },
  ]
  return (
    <div className="lang" role="group" aria-label="Language">
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          className={lang === o.id ? 'on' : ''}
          aria-pressed={lang === o.id}
          onClick={() => setLang(o.id)}
        >
          {lang === o.id && (
            <motion.span layoutId="lang-pill" className="lang-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
          )}
          <span className="lang-text">{o.label}</span>
        </button>
      ))}
    </div>
  )
}

export function Header({ t, lang, setLang }) {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
    >
      <div className="wrap header-in">
        <a className="brand" href="#top" aria-label="Vijaya Tech Solutions">
          <img src={markUrl} alt="" width="34" height="35" />
          <span className="brand-text">
            <b>Vijaya</b>
            <i>Tech Solutions</i>
          </span>
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#services">{t.nav.services}</a>
          <a href="#products">{t.nav.products}</a>
          <a href="#process">{t.nav.process}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="header-actions">
          <LangToggle lang={lang} setLang={setLang} />
          <a className="btn btn-wa btn-sm hide-sm" href={waLink(t.contact.waGreeting)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} aria-hidden="true" />
            {t.cta.whatsapp}
          </a>
        </div>
      </div>
    </motion.header>
  )
}

/* ------------------------------------------------------------------ Hero */

function Rotator({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    setI(0)
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400)
    return () => clearInterval(id)
  }, [words])
  return (
    <span className="rotator" aria-live="off">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '70%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-70%', opacity: 0 }}
          transition={{ duration: 0.38, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const chipIcons = [Globe, Smartphone, CreditCard, Rocket]
const chipPos = [
  { top: '6%', left: '-2%' },
  { top: '14%', right: '-4%' },
  { bottom: '20%', left: '-6%' },
  { bottom: '8%', right: '0%' },
]

export function Hero({ t }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, -70])
  const rot = useTransform(scrollY, [0, 700], [0, 5])
  const h = t.hero

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <motion.i
          className="glow glow-blue"
          animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.i
          className="glow glow-gold"
          animate={{ x: [0, -34, 0], y: [0, -20, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        />
        <i className="grid-lines" />
      </div>

      <div className="wrap hero-in">
        <div className="hero-copy">
          <motion.p
            className="kicker"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="kicker-dot" />
            {h.kicker}
          </motion.p>

          <motion.h1
            className="headline"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}
          >
            {h.headline.map((w, idx) => (
              <span className="mask" key={idx}>
                <motion.span
                  className={`word ${w.hl ? 'hl-' + w.hl : ''}`}
                  variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.85, ease } } }}
                >
                  {w.t}
                  {w.hl === 'magic' && (
                    <motion.i
                      className="uline"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 1.1, duration: 0.8, ease }}
                    />
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="build-line"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease }}
          >
            <span>{h.lead}</span> <Rotator words={h.rotate} />
          </motion.p>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7, ease }}
          >
            {h.sub}
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7, ease }}
          >
            <a className="btn btn-gold" href="#products">
              {t.cta.products}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={waLink(t.contact.waGreeting)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              {t.cta.whatsapp}
            </a>
          </motion.div>
        </div>

        <motion.div className="hero-visual" style={{ y }}>
          <motion.div
            className="mark-wrap"
            initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 1, ease }}
            style={{ rotate: rot }}
          >
            <motion.img
              className="mark"
              src={markUrl}
              alt="Vijaya Tech Solutions logo mark"
              width="440"
              height="452"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          {h.chips.map((label, i) => {
            const Icon = chipIcons[i]
            return (
              <motion.div
                key={label}
                className="chip"
                style={chipPos[i]}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.12, type: 'spring', stiffness: 220, damping: 16 }}
              >
                <motion.span
                  className="chip-in"
                  animate={{ y: [0, i % 2 ? 8 : -8, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </motion.span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- Services */

const serviceIcons = [Globe, LayoutDashboard, Smartphone, CreditCard, Rocket, Lightbulb]

export function Services({ t }) {
  const s = t.services
  return (
    <section className="section light" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead id="services-h" title={s.title} sub={s.sub} />
        <motion.ul className="grid-services" variants={group} initial="hidden" whileInView="show" viewport={inView}>
          {s.items.map((it, i) => {
            const Icon = serviceIcons[i]
            return (
              <motion.li className="svc" key={i} variants={item} whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                <span className="svc-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- Products */

function Tilt({ children, className }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 18 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 18 })
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  )
}

export function Products({ t }) {
  const p = t.products
  return (
    <section className="section tint" id="products" aria-labelledby="products-h">
      <div className="wrap">
        <SectionHead id="products-h" title={p.title} sub={p.sub} />
        <motion.div className="grid-products" variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
          <motion.article className="card bill" variants={item}>
            <Tilt className="logo-panel">
              <img src={billUrl} alt="VaagaBill logo" width="300" height="300" loading="lazy" />
            </Tilt>
            <div className="card-body">
              <div className="name-row">
                <h3>{p.bill.name}</h3>
                <span className="pill">
                  <Smartphone size={14} aria-hidden="true" />
                  {p.bill.platform}
                </span>
              </div>
              <p className="tagline">{p.bill.tag}</p>
              <p className="card-text">{p.bill.text}</p>
              <ul className="points">
                {p.bill.points.map((pt, pi) => (
                  <li key={pi}>
                    <Check size={16} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="price-row">
                <p className="price-note">{p.bill.price}</p>
                <a className="btn btn-navy" href={waLink(p.bill.waText)} target="_blank" rel="noopener noreferrer">
                  {p.bill.button}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>

          <motion.article className="card own" variants={item}>
            <p className="eyebrow on-dark">{p.own.eyebrow}</p>
            <Tilt className="logo-panel small">
              <img src={valamUrl} alt="Valam 360 logo" width="240" height="240" loading="lazy" />
            </Tilt>
            <div className="name-row">
              <h3>{p.own.name}</h3>
              <span className="pill inhouse">
                <i className="pulse" aria-hidden="true" />
                {p.own.badge}
              </span>
            </div>
            <p className="tagline gold">{p.own.tag}</p>
            <p className="card-text">{p.own.text}</p>
            <p className="note">
              <Lock size={14} aria-hidden="true" />
              {p.own.note}
            </p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- Process */

const whyIcons = [IndianRupee, UserCheck, Languages, MousePointerClick]

export function Process({ t }) {
  const p = t.process
  return (
    <section className="section light" id="process" aria-labelledby="process-h">
      <div className="wrap">
        <SectionHead id="process-h" title={p.title} sub={p.sub} />
        <div className="steps-wrap">
          <motion.span
            className="proc-line"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.5, ease }}
          />
          <motion.ol className="steps" variants={group} initial="hidden" whileInView="show" viewport={inView}>
            {p.steps.map((s, i) => (
              <motion.li key={i} className="step" variants={item}>
                <span className={`dot ${s.tag ? 'dot-' + (i === 0 ? 'logic' : 'magic') : ''}`} aria-hidden="true" />
                {s.tag && <span className={`tag ${i === 0 ? 'logic' : 'magic'}`}>{s.tag}</span>}
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <motion.ul className="why" variants={group} initial="hidden" whileInView="show" viewport={inView}>
          {p.why.map((w, i) => {
            const Icon = whyIcons[i]
            return (
              <motion.li key={i} variants={itemFade}>
                <Icon size={20} aria-hidden="true" />
                <div>
                  <h4>{w.title}</h4>
                  <p>{w.text}</p>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- Contact */

function CopyRow({ icon: Icon, label, value, href, t, external }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch (e) {
      const sel = window.getSelection()
      const el = document.getElementById('val-' + label)
      if (sel && el) {
        const r = document.createRange()
        r.selectNodeContents(el)
        sel.removeAllRanges()
        sel.addRange(r)
      }
    }
  }
  return (
    <li className="crow">
      <span className="crow-icon">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div className="crow-text">
        <span className="crow-label">{label}</span>
        <a id={'val-' + label} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {value}
        </a>
      </div>
      <button type="button" className="copy" onClick={copy} aria-label={`${t.contact.copy} ${label}`}>
        {done ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span>{done ? t.contact.copied : t.contact.copy}</span>
      </button>
    </li>
  )
}

export function Contact({ t }) {
  const c = t.contact
  const f = c.form
  const [name, setName] = useState('')
  const [need, setNeed] = useState(0)
  const [message, setMessage] = useState('')
  const [err, setErr] = useState('')

  const text = [c.waGreeting, `${f.name}: ${name.trim()}`, `${f.need} ${f.needs[need]}`, message.trim()]
    .filter(Boolean)
    .join('\n')

  const guard = (e) => {
    if (!name.trim()) {
      e.preventDefault()
      setErr(f.errName)
      document.getElementById('f-name')?.focus()
    }
  }

  return (
    <section className="section tint" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact-grid">
        <div>
          <Reveal>
            <h2 id="contact-h" className="left">{c.title}</h2>
            <p className="sec-sub left">{c.sub}</p>
          </Reveal>
          <Reveal>
            <a className="btn btn-wa btn-lg" href={waLink(c.waGreeting)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} aria-hidden="true" />
              {t.cta.whatsapp}
            </a>
            <ul className="crows">
              <CopyRow icon={Phone} label={c.phone} value={CONTACT.phoneDisplay} href={`tel:${CONTACT.whatsapp}`} t={t} />
              <CopyRow icon={Mail} label={c.email} value={CONTACT.email} href={`mailto:${CONTACT.email}`} t={t} />
            </ul>
          </Reveal>
        </div>

        <Reveal className="form-card">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <h3>{f.title}</h3>
            <label htmlFor="f-name">{f.name}</label>
            <input
              id="f-name"
              type="text"
              placeholder={f.namePh}
              value={name}
              autoComplete="name"
              aria-invalid={err ? 'true' : 'false'}
              aria-describedby={err ? 'f-name-err' : undefined}
              onChange={(e) => {
                setName(e.target.value)
                setErr('')
              }}
            />
            {err && (
              <p className="err" id="f-name-err" role="alert">
                {err}
              </p>
            )}
            <label htmlFor="f-need">{f.need}</label>
            <select id="f-need" value={need} onChange={(e) => setNeed(Number(e.target.value))}>
              {f.needs.map((n, i) => (
                <option value={i} key={n}>
                  {n}
                </option>
              ))}
            </select>
            <label htmlFor="f-msg">{f.message}</label>
            <textarea id="f-msg" rows="4" placeholder={f.messagePh} value={message} onChange={(e) => setMessage(e.target.value)} />
            <motion.a
              className="btn btn-wa btn-block"
              href={waLink(text)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={guard}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={18} aria-hidden="true" />
              {f.send}
            </motion.a>
            <p className="hint">{f.hint}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Footer */

export function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <img src={markUrl} alt="" width="40" height="41" />
          <div>
            <b>Vijaya Tech Solutions</b>
            <p>{t.footer.line}</p>
          </div>
        </div>
        <p className="copy-line">
          © 2026 Vijaya Tech Solutions. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
