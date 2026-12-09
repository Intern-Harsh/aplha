import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  CalendarDays,
  Home,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Mark, CampusBadge } from './Brand'
import { DialogHeading } from './Dialog'

const links = [
  ['home', 'Home', Home],
  ['events', 'Events', Trophy],
  ['schedule', 'Schedule', CalendarDays],
  ['team', 'Team', Users],
  ['contact', 'Contact', Mail],
]

function NavLinks({ active, navigate }) {
  return links.map(([id, label, Icon]) => (
    <a
      key={id}
      className={active === id ? 'nav-link current' : 'nav-link'}
      href={`/#${id}`}
      aria-current={active === id ? 'location' : undefined}
      onClick={(event) => {
        event.preventDefault()
        navigate(id)
      }}
    >
      <Icon size={16} />
      {label}
    </a>
  ))
}

function Controls({ dark, sound, onTheme, onSound, onSearch }) {
  return (
    <div className="nav-tools">
      <button
        type="button"
        className="icon-button quick-search-button"
        onClick={onSearch}
        aria-label="Quick search (Ctrl+K)"
        title="Quick search · Ctrl+K"
      >
        <Search size={18} />
        <kbd aria-hidden="true">Ctrl K</kbd>
      </button>
      <button
        type="button"
        className="sound-button"
        onClick={onSound}
        aria-pressed={sound}
        aria-label={`Sound effects ${sound ? 'on' : 'off'}`}
        title="Festival music and sound effects"
      >
        {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>{sound ? 'ON' : 'OFF'}</span>
      </button>
      <button
        type="button"
        className="theme-toggle"
        role="switch"
        aria-checked={dark}
        aria-label="Dark mode"
        onClick={onTheme}
      >
        <span>
          <Sun size={14} />
        </span>
        <span>
          <Moon size={14} />
        </span>
      </button>
    </div>
  )
}

export function MobileMenu({ navigate, onRegister, ...props }) {
  return (
    <>
      <DialogHeading label="RVITM Bengaluru">Menu</DialogHeading>
      <nav aria-label="Mobile navigation" className="drawer-links">
        <NavLinks navigate={navigate} />
      </nav>
      <Controls {...props} />
      <button className="primary-button full" onClick={onRegister}>
        Register Now <ArrowRight size={18} />
      </button>
      <CampusBadge />
    </>
  )
}

export default function Navbar({ navigate, onRegister, onMenu, arrivalStyle, ...props }) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    let frame = 0
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      frame = 0
      const line = Math.max(100, window.innerHeight * 0.25)
      const section = sections.filter((el) => el && el.getBoundingClientRect().top <= line).at(-1)
      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2
      setActive(bottom ? 'contact' : section?.id || 'home')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return (
    <motion.header className="site-header" style={arrivalStyle}>
      <div className="nav-shell">
        <a
          className="wordmark"
          href="/#home"
          onClick={(e) => {
            e.preventDefault()
            navigate('home')
          }}
          aria-label="RoboFiesta’26 home"
        >
          <Mark />
          <span>ROBOFIESTA’26</span>
        </a>
        <nav className="desktop-links" aria-label="Primary navigation">
          <NavLinks active={active} navigate={navigate} />
        </nav>
        <div className="desktop-tools">
          <Controls {...props} />
          <CampusBadge />
        </div>
        <button className="primary-button nav-register" onClick={onRegister}>
          Register Now <ArrowRight size={17} />
        </button>
        <button
          className="menu-button icon-button"
          onClick={onMenu}
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
        >
          <Menu />
        </button>
      </div>
    </motion.header>
  )
}
