import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useMotionPreference } from '../useMotionPreference'
import { touchPress } from '../touchPress'
import { ArrowRight, BedDouble, CalendarDays, ChevronDown, Crosshair } from 'lucide-react'
import { contact, featured, festivalStart } from '../data/eventsData'
import EventIcon from './EventIcon'

function Countdown() {
  const remaining = () => Math.max(0, Math.floor((Date.parse(festivalStart) - Date.now()) / 1000))
  const [seconds, setSeconds] = useState(remaining)
  useEffect(() => {
    if (!remaining()) return
    const id = setInterval(() => {
      const next = remaining()
      setSeconds(next)
      if (!next) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [])
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
  return (
    <div className="countdown-row">
      <div
        className="countdown mono"
        role="timer"
        aria-label={`Festival countdown: ${values[0]} days, ${values[1]} hours, ${values[2]} minutes, ${values[3]} seconds`}
      >
        {values.map((n, i) => (
          <span key={i}>
            {i > 0 && <i>:</i>}
            {String(n).padStart(2, '0')}
            <small>{'dhms'[i]}</small>
          </span>
        ))}
      </div>
      <span className="count-label eyebrow">
        {seconds ? 'Countdown to launch' : 'Launch · 09 Dec, 09:00 IST'}
      </span>
    </div>
  )
}

function Accommodation({ open, setOpen }) {
  const ref = useRef(null),
    trigger = useRef(null)
  useEffect(() => {
    if (!open) return
    function dismiss(e) {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open, setOpen])
  return (
    <div className="accommodation" ref={ref}>
      <button
        ref={trigger}
        className="info-pill"
        aria-expanded={open}
        aria-controls="stay-info"
        onClick={() => setOpen(!open)}
      >
        <BedDouble size={15} />
        Accommodation Info
        <ChevronDown size={13} />
      </button>
      {open && (
        <div className="stay-popover" id="stay-info">
          <strong>Accommodation is full.</strong>
          <p>RVITM cannot accept further accommodation requests for this edition.</p>
          <a href={`tel:+91${contact.phone}`}>Call the coordinator</a>
        </div>
      )}
    </div>
  )
}

export default function Hero({ entered, onEvent, onNavigate, accommodation, setAccommodation, onMascot }) {
  const reduced = useMotionPreference()
  const reveal = {
    hidden: { opacity: 0, y: reduced ? 0 : 10 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] } },
  }
  const labels = ['Speed', 'Web dev', 'Combat', 'Coding']
  return (
    <section id="home" aria-labelledby="home-title" className="hero">
      <div className="hero-frame container-lab">
        <div className="hero-stage">
          <motion.div
            className="hero-copy"
            initial={entered ? false : 'hidden'}
            animate={entered ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: reduced ? 0 : 0.065 } } }}
          >
            <motion.p variants={reveal} className="status-line eyebrow">
              <i className="signal-dot" />
              RVITM presents · Dec 9–10, 2026 · Bengaluru
            </motion.p>
            <motion.div variants={reveal}>
              <h1 id="home-title" tabIndex={-1}>
                ROBOFIESTA’26
              </h1>
              <p className="hero-subtitle">Annual national robotics &amp; tech festival</p>
            </motion.div>
            <motion.p variants={reveal} className="hero-summary">
              Two days of robotics, innovation, competitions, workshops, and high-voltage ideas.
            </motion.p>
            <motion.div variants={reveal}>
              <Countdown />
            </motion.div>
            <motion.dl variants={reveal} className="stats-grid">
              {[
                ['19', 'Arena challenges'],
                ['₹1 Lakh+', 'Prize pool'],
                ['2 Days', 'Of innovation'],
                ['1500+', 'Participants'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </motion.dl>
            <motion.div variants={reveal} className="hero-actions">
              <a
                className="primary-button"
                href="/#events"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('events')
                }}
              >
                Explore Events <ArrowRight size={18} />
              </a>
              <a
                className="outline-button"
                href="/#schedule"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('schedule')
                }}
              >
                View Schedule <CalendarDays size={16} />
              </a>
            </motion.div>
            <motion.div variants={reveal}>
              <Accommodation open={accommodation} setOpen={setAccommodation} />
            </motion.div>
          </motion.div>
          <button className="hero-art" onClick={onMascot} aria-label="Greet the festival mascot">
            <img
              src="/media/makers-1280.webp"
              srcSet="/media/makers-720.webp 720w, /media/makers-1280.webp 1280w"
              sizes="(max-width: 767px) 100vw, 60vw"
              width="1280"
              height="693"
              alt="A girl in a cobalt flight jacket and a white humanoid robot reaching toward the viewer"
              decoding="async"
            />
          </button>
        </div>
        <div className="featured-strip">
          <div className="strip-heading">
            <h2 className="eyebrow">Featured events</h2>
            <span aria-hidden="true" />
            <Crosshair size={14} aria-hidden="true" />
          </div>
          <div className="featured-grid">
            {featured.map((event, i) => (
              <button className="featured-card" key={event.id} {...touchPress} onClick={() => onEvent(event)}>
                <span className="featured-meta">
                  <span className="eyebrow">
                    0{i + 1} · {labels[i]}
                  </span>
                  <EventIcon id={event.id} size={27} />
                </span>
                <span className="featured-name">
                  <strong>{event.name}</strong>
                  <span className="square-arrow">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
