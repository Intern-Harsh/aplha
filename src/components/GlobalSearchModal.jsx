import { useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Search } from 'lucide-react'
import { dayLabel, events, matchesEvent, timing } from '../data/eventsData'
import { DialogHeading } from './Dialog'
import EventIcon from './EventIcon'

export default function GlobalSearchModal({ onEvent }) {
  const [query, setQuery] = useState(''),
    [scope, setScope] = useState('All')
  const list = useRef(null),
    field = useRef(null)
  const groups = [
    ['Events', events.filter((e) => matchesEvent(e, query))],
    [
      'Schedule',
      events
        .filter((e) => matchesEvent(e, query, true))
        .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start)),
    ],
  ].filter(([name]) => scope === 'All' || scope === name)
  const count = groups.reduce((total, [, items]) => total + items.length, 0)
  function navigateResults(e) {
    const buttons = [...list.current.querySelectorAll('button')]
    if (!buttons.length) return
    const index = buttons.indexOf(document.activeElement)
    if (e.key === 'Enter' && document.activeElement === field.current) {
      e.preventDefault()
      buttons[0].click()
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (e.key === 'ArrowUp' && index <= 0) field.current.focus()
      else buttons[Math.min(buttons.length - 1, index + (e.key === 'ArrowDown' ? 1 : -1))]?.focus()
    }
  }
  return (
    <div onKeyDown={navigateResults}>
      <DialogHeading label="Festival index / Ctrl + K">Quick search</DialogHeading>
      <div className="search-field">
        <Search size={19} />
        <input
          ref={field}
          data-initial-focus
          aria-label="Search events and schedule"
          placeholder="Event, track, day or time…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="search-scopes">
        {['All', 'Events', 'Schedule'].map((s) => (
          <button key={s} aria-pressed={s === scope} className="small-pill" onClick={() => setScope(s)}>
            {s}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {count} results
      </span>
      <div className="global-results" ref={list}>
        {groups.map(
          ([name, list]) =>
            list.length > 0 && (
              <section key={name}>
                <h3 className="eyebrow">
                  {name} [{list.length}]
                </h3>
                {list.map((event) => (
                  <button className="result-row" onClick={() => onEvent(event)} key={event.id}>
                    {name === 'Events' ? <EventIcon id={event.id} size={19} /> : <CalendarDays size={18} />}
                    <span>
                      <strong>{event.name}</strong>
                      <small>
                        {name === 'Events'
                          ? `${event.track} · ${event.discipline}`
                          : `${dayLabel(event.day)} · ${timing(event).split(' · ')[1]}`}
                      </small>
                    </span>
                    <ArrowRight size={15} />
                  </button>
                ))}
              </section>
            )
        )}
        {!count && <p className="fine-note">No matches. Try “Robo”, “Day 2” or “11:00 AM”.</p>}
      </div>
    </div>
  )
}
