import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useMotionPreference } from '../useMotionPreference'
import { ArrowRight } from 'lucide-react'
import { clock, dayLabel, events, timingNote } from '../data/eventsData'

export default function ScheduleSection({ onEvent }) {
  const reduced = useMotionPreference()
  const [day, setDay] = useState(1),
    tabRefs = useRef([])
  const items = events
    .filter((event) => event.day === day)
    .sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name))
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="section-block schedule-section">
      <div className="container-lab">
        <div className="section-topline eyebrow">
          <span>02 / Program &amp; resources</span>
          <span>RVITM Bengaluru · All times IST</span>
        </div>
        <h2 className="section-title" id="schedule-title" tabIndex={-1}>
          Schedule
        </h2>
        <div className="day-tabs" role="tablist" aria-label="Mission timeline days">
          {[1, 2].map((n) => (
            <button
              key={n}
              role="tab"
              ref={(el) => {
                tabRefs.current[n] = el
              }}
              id={`day-tab-${n}`}
              aria-controls="schedule-panel"
              aria-selected={n === day}
              tabIndex={n === day ? 0 : -1}
              className={`filter-pill ${n === day ? 'selected' : ''}`}
              onClick={() => setDay(n)}
              onKeyDown={(e) => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
                e.preventDefault()
                const next = e.key === 'Home' ? 1 : e.key === 'End' ? 2 : 3 - day
                setDay(next)
                tabRefs.current[next]?.focus()
              }}
            >
              {n === day && (
                <motion.span
                  className="active-fill"
                  layoutId="schedule-day"
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 450, damping: 38 }}
                />
              )}
              <span>{dayLabel(n)}</span>
            </button>
          ))}
        </div>
        <motion.div
          key={day}
          role="tabpanel"
          id="schedule-panel"
          aria-labelledby={`day-tab-${day}`}
          className="schedule-panel"
          initial={reduced ? false : { opacity: 0.65, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {['Technical', 'Auxiliary', 'E-Games'].map((track) => (
            <section key={track} className="schedule-group">
              <h3 className="eyebrow">
                {track}{' '}
                <span>/ {String(items.filter((e) => e.track === track).length).padStart(2, '0')}</span>
              </h3>
              {items
                .filter((e) => e.track === track)
                .map((event) => (
                  <button key={event.id} className="schedule-row" onClick={() => onEvent(event)}>
                    <span className="schedule-time mono">
                      {clock(event.start)} <small>to {clock(event.end)}</small>
                    </span>
                    <strong>{event.name}</strong>
                    <span className="schedule-meta">
                      <span className={`schedule-tag ${event.discipline === 'Web dev' ? 'warm-tag' : ''}`}>
                        {event.discipline}
                      </span>
                      <span className={`availability ${event.status === 'Open' ? 'available' : ''}`}>
                        <i />
                        {event.status}
                      </span>
                    </span>
                    <span className="row-venue mono">Venue · {event.venue}</span>
                    <span className="round-arrow">
                      <ArrowRight size={16} />
                    </span>
                  </button>
                ))}
            </section>
          ))}
        </motion.div>
        <p className="fine-note">{timingNote}</p>
      </div>
    </section>
  )
}
