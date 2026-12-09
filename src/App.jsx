import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useMotionValue, useTransform } from 'motion/react'
import { eventById } from './data/eventsData'
import { useFestivalSound } from './useFestivalSound'
import { usePageScrollLock } from './usePageScrollLock'
import LandingEntry from './components/LandingEntry'
import Navbar, { MobileMenu } from './components/Navbar'
import Hero from './components/Hero'
import EventsSection, { PosterWall } from './components/EventsSection'
import EventModal from './components/EventModal'
import GlobalSearchModal from './components/GlobalSearchModal'
import ScheduleSection from './components/ScheduleSection'
import TreasureHunt from './components/TreasureHunt'
import RegistrationModal from './components/RegistrationModal'
import SponsorsTeamFAQ, { CrewDirectory } from './components/SponsorsTeamFAQ'
import Footer, { EggVault } from './components/Footer'
import RoboBotHead from './components/RoboBotHead'
import Dialog from './components/Dialog'

const sections = ['home', 'events', 'schedule', 'team', 'contact']
function locationView() {
  const [, path, slug] = location.pathname.split('/')
  const hash = location.hash.slice(1)
  const event = path === 'events' && Object.hasOwn(eventById, slug) ? eventById[slug] : null
  return {
    section: sections.includes(hash) ? hash : sections.includes(path) ? path : 'home',
    event,
    accommodation: path === 'accommodation',
    entry: !path && !hash,
  }
}
function readCards() {
  try {
    return JSON.parse(localStorage.getItem('rf26:vault') || '{}') || {}
  } catch {
    return {}
  }
}
function scrollToSection(id, focus = true, instant = false) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({
    behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
  if (focus) el.querySelector('h1, h2')?.focus({ preventScroll: true })
}

export default function App() {
  const [arrival] = useState(locationView)
  const [entry, setEntry] = useState(arrival.entry),
    [revealed, setRevealed] = useState(!arrival.entry)
  const handoff = useMotionValue(0)
  const headerPosition = useTransform(
    handoff,
    [0, 0.027, 0.087, 0.338, 0.53, 0.697, 0.908],
    ['-101%', '-99%', '-83%', '-35%', '-18%', '-8%', '0%']
  )
  const pagePosition = useTransform(
    handoff,
    (v) => `translate3d(0, calc((100dvh - var(--entry-header)) * ${1 - v}), 0)`
  )
  const lifting = entry && revealed
  const [panel, setPanel] = useState(arrival.event ? { type: 'event', id: arrival.event.id } : null)
  const [accommodation, setAccommodation] = useState(arrival.accommodation)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [cards, setCards] = useState(readCards),
    [notice, setNotice] = useState('')
  const taps = useRef({ count: 0, last: 0 }),
    noticeTimer = useRef(0)
  const { sound, toggleSound } = useFestivalSound(panel?.type)
  const revealHome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setRevealed(true)
  }, [])
  const finishEntry = useCallback(() => {
    setEntry(false)
    setRevealed(true)
  }, [])
  usePageScrollLock(entry)
  useLayoutEffect(() => {
    if (!entry && arrival.entry) document.getElementById('home-title')?.focus({ preventScroll: true })
  }, [entry, arrival.entry])
  useEffect(() => {
    if (!arrival.entry) scrollToSection(arrival.section, false, true)
    function followHistory() {
      const route = locationView()
      setEntry(false)
      setRevealed(true)
      setAccommodation(route.accommodation)
      setPanel(route.event ? { type: 'event', id: route.event.id } : null)
      if (!route.event && !history.state?.keepScroll)
        requestAnimationFrame(() => scrollToSection(route.section, false, true))
    }
    window.addEventListener('popstate', followHistory)
    window.addEventListener('hashchange', followHistory)
    return () => {
      window.removeEventListener('popstate', followHistory)
      window.removeEventListener('hashchange', followHistory)
      clearTimeout(noticeTimer.current)
    }
  }, [arrival])
  useEffect(() => {
    if (entry) return
    function hotkey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPanel({ type: 'search' })
      }
    }
    window.addEventListener('keydown', hotkey)
    return () => window.removeEventListener('keydown', hotkey)
  }, [entry])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0D1014' : '#F4F2ED'
    try {
      localStorage.setItem('rf26:theme', dark ? 'dark' : 'light')
    } catch {
      /* The switch also works without storage. */
    }
  }, [dark])
  function navigate(id) {
    setPanel(null)
    setAccommodation(false)
    if (location.pathname + location.hash !== `/#${id}`) history.pushState(null, '', `/#${id}`)
    requestAnimationFrame(() => scrollToSection(id))
  }
  function onEvent(event) {
    if (!event) return
    if (!locationView().event) {
      history.replaceState({ ...history.state, keepScroll: true }, '')
      history.pushState({ localEvent: true }, '', `/events/${event.id}`)
    } else history.replaceState(history.state, '', `/events/${event.id}`)
    setPanel({ type: 'event', id: event.id })
  }
  function closePanel() {
    setPanel(null)
    if (locationView().event) {
      if (history.state?.localEvent) history.back()
      else {
        history.replaceState(null, '', '/#events')
        requestAnimationFrame(() => scrollToSection('events', true, true))
      }
    }
  }
  function collect(id) {
    if (cards[id]) return
    const updated = {
      ...readCards(),
      ...cards,
      [id]: {
        serial: `RF26-${id === 'operator' ? '00' : '01'}-${crypto.getRandomValues(new Uint16Array(1))[0].toString(16).toUpperCase().padStart(4, '0')}`,
      },
    }
    setCards(updated)
    try {
      localStorage.setItem('rf26:vault', JSON.stringify(updated))
    } catch {
      /* Keep the collection for the visit. */
    }
    setNotice(
      id === 'operator'
        ? 'Hello, Operator! Training card added to your Egg Vault.'
        : 'Treasure Keeper card added to your Egg Vault.'
    )
    clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setNotice(''), 3500)
  }
  function greet() {
    const now = performance.now()
    taps.current.count = now - taps.current.last < 1600 ? taps.current.count + 1 : 1
    taps.current.last = now
    if (taps.current.count === 3) collect('operator')
  }
  const onRegister = (id) => setPanel({ type: 'register', id: typeof id === 'string' ? id : null })
  const onPosters = (id) => setPanel({ type: 'posters', id })
  const navProps = {
    navigate,
    dark,
    sound,
    onTheme: () => setDark(!dark),
    onSound: toggleSound,
    onSearch: () => setPanel({ type: 'search' }),
    onRegister,
  }
  return (
    <MotionConfig reducedMotion="user">
      <div inert={entry || undefined} className="main-site">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar
          {...navProps}
          arrivalStyle={lifting ? { y: headerPosition, zIndex: 81 } : undefined}
          onMenu={() => setPanel({ type: 'menu' })}
        />
        <motion.main id="main-content" tabIndex={-1} style={{ transform: lifting ? pagePosition : 'none' }}>
          <Hero
            entered={revealed}
            onEvent={onEvent}
            onNavigate={navigate}
            accommodation={accommodation}
            setAccommodation={setAccommodation}
            onMascot={greet}
          />
          <EventsSection onEvent={onEvent} onPosters={onPosters} />
          <ScheduleSection onEvent={onEvent} />
          <TreasureHunt onFind={() => collect('chest')} />
          <SponsorsTeamFAQ onCrew={() => setPanel({ type: 'crew' })} />
        </motion.main>
        <Footer navigate={navigate} onVault={() => setPanel({ type: 'vault' })} />
        <RoboBotHead
          onEvent={onEvent}
          onNavigate={navigate}
          onRegister={onRegister}
          suspended={entry || Boolean(panel)}
        />
      </div>
      {entry && (
        <LandingEntry onFinish={finishEntry} onReveal={revealHome} handoff={handoff} onMascot={greet} />
      )}
      {panel && !entry && (
        <Dialog
          view={panel.type}
          onClose={closePanel}
          wide={['event', 'register', 'crew'].includes(panel.type)}
        >
          {panel.type === 'event' && (
            <EventModal event={eventById[panel.id]} onRegister={onRegister} onPosters={onPosters} />
          )}
          {panel.type === 'search' && <GlobalSearchModal onEvent={onEvent} />}
          {panel.type === 'register' && <RegistrationModal key={panel.id || 'all'} initialId={panel.id} />}
          {panel.type === 'posters' && <PosterWall initialId={panel.id} onEvent={onEvent} />}
          {panel.type === 'crew' && <CrewDirectory />}
          {panel.type === 'menu' && <MobileMenu {...navProps} />}
          {panel.type === 'vault' && (
            <EggVault
              cards={cards}
              onReset={() => {
                setCards({})
                try {
                  localStorage.removeItem('rf26:vault')
                } catch {
                  /* Session only. */
                }
              }}
            />
          )}
        </Dialog>
      )}
      {notice && (
        <div className="discovery-notice" role="status">
          {notice}
        </div>
      )}
    </MotionConfig>
  )
}
