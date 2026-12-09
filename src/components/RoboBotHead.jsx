import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useMotionPreference } from '../useMotionPreference'
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Map, Phone, Send, Ticket, X } from 'lucide-react'
import { contact, events, money, teamLabel, timing } from '../data/eventsData'

function Helmet() {
  const reduced = useMotionPreference()
  const eye = (x, right) => {
    const arc = `M${x} 51q4-8 8 0`,
      open = `M${x + 4} 46q0 5 0 8`,
      shut = `M${x} 51q4 0 8 0`
    return (
      <path d={arc} fill="none" stroke="#5be7ff" strokeWidth="4" strokeLinecap="round">
        {!reduced && (
          <animate
            attributeName="d"
            values={[arc, arc, open, shut, open, open, right ? shut : arc, arc].join(';')}
            keyTimes="0;0.23;0.32;0.35;0.38;0.7;0.77;1"
            dur="7s"
            repeatCount="indefinite"
          />
        )}
      </path>
    )
  }
  return (
    <svg viewBox="0 0 100 90" aria-hidden="true" className="helmet-svg">
      <defs>
        <linearGradient id="shell-metal" x1=".2" x2=".83" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".35" stopColor="#f3f5f2" />
          <stop offset=".62" stopColor="#d6dcdf" />
          <stop offset=".83" stopColor="#a2acb4" />
          <stop offset="1" stopColor="#626e78" />
        </linearGradient>
        <linearGradient id="visor-glass" x1=".15" x2=".8" y2="1">
          <stop stopColor="#51616b" />
          <stop offset=".4" stopColor="#19222d" />
          <stop offset=".72" stopColor="#0b131d" />
          <stop offset="1" stopColor="#354e62" />
        </linearGradient>
      </defs>
      <g stroke="#596779" strokeWidth="2.5" strokeLinecap="round">
        <path d="m13 41-2-17m76 17 2-17" />
      </g>
      <g fill="#4baae4">
        <circle cx="11" cy="23" r="3" />
        <circle cx="89" cy="23" r="3" />
      </g>
      <g fill="url(#shell-metal)" stroke="#87919b" strokeWidth="1.2">
        <rect x="5" y="38" width="15" height="26" rx="7" />
        <rect x="80" y="38" width="15" height="26" rx="7" />
        <path d="M13 44c0-21 13-32 37-32s37 11 37 32v9c0 16-11 25-37 25S13 69 13 53Z" />
      </g>
      <path d="M33 15q16-5 34 0l-5 8H38Z" fill="#fff" opacity=".85" />
      <path d="M19 41q0-10 12-12 19-3 38 0 12 2 12 12v10q0 16-14 17-17 3-34 0-14-1-14-16Z" fill="#727e87" />
      <path
        d="M21 42q0-9 11-11 18-3 36 0 11 2 11 11v9q0 13-12 15-17 3-34 0-12-2-12-15Z"
        fill="url(#visor-glass)"
      />
      <path d="M26 39q6-7 24-6" stroke="#93a9bc" strokeWidth="2" fill="none" opacity=".52" />
      <motion.g
        animate={reduced ? { x: 0 } : { x: [0, 0, 2, 2, -1, 0] }}
        transition={reduced ? { duration: 0 } : { duration: 7, repeat: Infinity }}
      >
        {eye(32, false)}
        {eye(60, true)}
      </motion.g>
      <path d="M45 58q5 5 10 0" fill="none" stroke="#70dded" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 72q20 6 40 0" fill="none" stroke="#edf1f2" strokeWidth="1.5" />
    </svg>
  )
}

function answer(question) {
  const text = question.toLowerCase()
  const event = events.find(
    (e) =>
      text.includes(e.name.toLowerCase().replace(' (moneyball)', '')) ||
      (e.id === 'moneyball' && text.includes('moneyball'))
  )
  if (event)
    return {
      text: `${event.name}: ${timing(event)}. Team: ${teamLabel(event)}. Fee: ${money(event.fee)}; prize pool: ${money(event.prize)}. ${event.rules[0]}`,
      action: 'event',
      id: event.id,
      label: 'Full event rules',
    }
  if (/stay|accommodation|hostel/.test(text))
    return {
      text: 'Accommodation is full for this edition. Call the festival desk for help planning your visit.',
      action: 'phone',
      label: `Call ${contact.phone}`,
    }
  if (/venue|map|address|where|location/.test(text))
    return { text: `RVITM · ${contact.address}.`, action: 'maps', label: 'Open in Maps' }
  if (/time|day|schedule|when/.test(text))
    return {
      text: 'The festival runs on 9–10 December 2026. Both days start at 9:00 AM IST. The timeline lists each tentative session.',
      action: 'schedule',
      label: 'View schedule',
    }
  if (/register|registration|pass|book|sold/.test(text))
    return {
      text: 'Choose an event, enter your team details and confirm your pass. Availability is shown on every event. A preview pass for a sold-out event does not reserve a seat.',
      action: 'register',
      label: 'Open registration',
    }
  if (/contact|phone|organizer|coordinator|help desk/.test(text))
    return {
      text: `The festival desk is available at ${contact.phone} or ${contact.email}.`,
      action: 'phone',
      label: 'Call coordinator',
    }
  if (/rule|event|team|fee|prize/.test(text))
    return {
      text: 'Open an event to see its rules, team size, fee and prize pool. Robo Race and Robo Sumo also include official PDF rulebooks.',
      action: 'events',
      label: 'Browse event rules',
    }
  return {
    text: 'Try an event name such as “Bug Squash”, or ask about registration, the venue, the schedule or accommodation.',
  }
}

const chips = [
  ['Event Rules', BookOpen],
  ['Venue Map', Map],
  ['Schedule', CalendarDays],
  ['Register', Ticket],
]
export default function RoboBotHead({ onNavigate, onRegister, onEvent, suspended }) {
  const [open, setOpen] = useState(false),
    [messages, setMessages] = useState([]),
    [text, setText] = useState('')
  const head = useRef(null),
    box = useRef(null),
    input = useRef(null),
    log = useRef(null)
  const reduced = useMotionPreference()
  function close() {
    setOpen(false)
    head.current?.focus({ preventScroll: true })
  }
  useLayoutEffect(() => {
    if (box.current) box.current.inert = !open
  }, [open])
  useEffect(() => {
    if (suspended) setOpen(false)
  }, [suspended])
  useEffect(() => {
    if (!open) return
    // Focus the heading on touch screens to avoid opening the soft keyboard over the chips.
    const target = matchMedia('(pointer: coarse)').matches ? box.current.querySelector('h2') : input.current
    target?.focus({ preventScroll: true })
    function escape(e) {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
    }
    function outside(e) {
      if (!box.current?.contains(e.target) && !head.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, open])
  function send(raw) {
    const question = raw.trim()
    if (!question) return
    setMessages((current) => [...current, { question, ...answer(question) }])
    setText('')
  }
  function act(action, id) {
    close()
    if (action === 'register') onRegister()
    else if (action === 'event') onEvent(events.find((e) => e.id === id))
    else onNavigate(action)
  }
  return (
    <aside className="bot-dock" aria-label="Festival assistant" hidden={suspended}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.section
            ref={box}
            className="bot-chat"
            id="bot-chat"
            aria-labelledby="chat-title"
            initial={reduced ? false : { opacity: 0, y: 9 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : 6 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: 'easeOut' }}
          >
            <header>
              <div>
                <h2 id="chat-title" tabIndex={-1}>
                  RoboBot
                </h2>
                <small className="online-label">
                  <i />
                  Online
                </small>
              </div>
              <button className="icon-button" aria-label="Close chat" onClick={close}>
                <X size={18} />
              </button>
            </header>
            <div className="chat-content">
              <p>Ask RoboBot about events, venue, or registration.</p>
              <div ref={log} className="chat-log" role="log" aria-label="Conversation" aria-live="polite">
                {messages.map((item, index) => (
                  <div key={index} className="exchange">
                    <p className="chat-question">
                      <b className="sr-only">You: </b>
                      {item.question}
                    </p>
                    <p>
                      <b className="sr-only">RoboBot: </b>
                      {item.text}
                    </p>
                    {item.action &&
                      (['maps', 'phone'].includes(item.action) ? (
                        <a
                          className="text-link"
                          href={item.action === 'maps' ? contact.maps : `tel:+91${contact.phone}`}
                          target={item.action === 'maps' ? '_blank' : undefined}
                          rel="noreferrer"
                        >
                          {item.label}
                          {item.action === 'phone' ? <Phone size={13} /> : <ArrowUpRight size={13} />}
                        </a>
                      ) : (
                        <button className="text-link" onClick={() => act(item.action, item.id)}>
                          {item.label} <ArrowRight size={13} />
                        </button>
                      ))}
                  </div>
                ))}
              </div>
              <div className="chat-chips">
                {chips.map(([label, Icon]) => (
                  <button
                    key={label}
                    className="small-pill"
                    onClick={() =>
                      label === 'Register'
                        ? act('register')
                        : label === 'Schedule'
                          ? act('schedule')
                          : send(label)
                    }
                  >
                    <Icon size={13} />
                    {label}
                  </button>
                ))}
              </div>
              <form
                className="chat-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  send(text)
                }}
              >
                <input
                  ref={input}
                  aria-label="Message RoboBot"
                  placeholder="Ask a question…"
                  maxLength={240}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button aria-label="Send message" disabled={!text.trim()}>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      <motion.button
        ref={head}
        className="bot-head"
        aria-label={open ? 'Close RoboBot' : 'Open RoboBot'}
        aria-expanded={open}
        aria-controls="bot-chat"
        onClick={() => setOpen(!open)}
        whileHover={reduced ? {} : { y: -4, rotate: -4 }}
        whileTap={reduced ? {} : { y: -7, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 480, damping: 15 }}
      >
        {!suspended && <Helmet />}
        <i className="bot-status" />
      </motion.button>
    </aside>
  )
}
