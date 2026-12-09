import { useState } from 'react'
import { motion } from 'motion/react'
import { useMotionPreference } from '../useMotionPreference'
import { touchPress } from '../touchPress'
import { ArrowLeft, ArrowRight, Images, Search, X } from 'lucide-react'
import { events, matchesEvent, money, teamLabel, tracks } from '../data/eventsData'
import EventIcon from './EventIcon'
import { DialogHeading } from './Dialog'

function Diagram({ event }) {
  return (
    <svg className="event-diagram" viewBox="0 0 112 72" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".75" opacity=".32">
        <path d="M3 55v7h8m88 0h9v-7M3 13V6h8m88 0h9v7M0 65h112" />
        <path d="M56 2v67M5 35h103" strokeDasharray="2 4" />
      </g>
      {event.id === 'robo-race' ? (
        <g
          stroke="currentColor"
          strokeWidth="1.7"
          fill="var(--tile-fill, var(--surface))"
          strokeLinejoin="round"
        >
          <path d="m15 43 23-12 36 4 21 11-21 12-45-5z" />
          <path d="m31 35 12-15 27 2 11 15-15 9z" />
          <path d="m46 23 21 2 8 10-19-2zM42 24l8 10-13-2z" />
          <path d="m36 20-8-7m-2 0h5m-8 28 5 4 15 2" />
          {[
            [27, 48],
            [69, 54],
            [85, 45],
          ].map(([x, y]) => (
            <g key={x}>
              <ellipse cx={x} cy={y} rx="8" ry="9" />
              <ellipse cx={x} cy={y} rx="3.6" ry="5" />
            </g>
          ))}
        </g>
      ) : (
        <EventIcon id={event.id} x="32" y="10" width="48" height="48" strokeWidth={1.15} />
      )}
    </svg>
  )
}

export function PosterWall({ initialId, onEvent }) {
  const [index, setIndex] = useState(
    Math.max(
      0,
      events.findIndex((e) => e.id === initialId)
    )
  )
  const event = events[index]
  function step(by) {
    setIndex((i) => (i + by + events.length) % events.length)
  }
  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
    >
      <DialogHeading label={`Official poster archive · ${index + 1} / ${events.length}`}>
        Poster wall
      </DialogHeading>
      <figure className="poster-view">
        <img
          src={`/posters/${event.id}.webp`}
          alt={`Official ${event.name} sold-out poster`}
          width="794"
          height="1123"
        />
        <figcaption className="sr-only">{event.name}</figcaption>
      </figure>
      <div className="poster-controls">
        <button className="icon-button" aria-label="Previous poster" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <button className="text-link" onClick={() => onEvent(event)}>
          {event.name} <ArrowRight size={16} />
        </button>
        <button className="icon-button" aria-label="Next poster" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}

export default function EventsSection({ onEvent, onPosters }) {
  const reduced = useMotionPreference()
  const [track, setTrack] = useState('All'),
    [query, setQuery] = useState('')
  const filtered = events.filter(
    (event) => (track === 'All' || event.track === track) && matchesEvent(event, query)
  )
  return (
    <section id="events" className="section-block catalog-section" aria-labelledby="events-title">
      <div className="container-lab">
        <div className="catalog-head">
          <div>
            <p className="eyebrow section-index">01 / Competition directory</p>
            <h2 className="section-title" id="events-title" tabIndex={-1}>
              Events <sup>[19]</sup>
            </h2>
            <p className="eyebrow section-caption">RoboFiesta’26 / Official events &amp; competitions</p>
          </div>
          <div className="search-field">
            <Search size={20} />
            <input
              type="search"
              aria-label="Search 19 events"
              placeholder="Search 19 events..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Clear event search">
                <X size={16} />
              </button>
            )}
          </div>
        </div>
        <div className="catalog-toolbar">
          <div className="filter-list" role="group" aria-label="Filter events by track">
            {['All', ...tracks].map((name) => {
              const count =
                name === 'All' ? events.length : events.filter((event) => event.track === name).length
              return (
                <button
                  className={`filter-pill ${name === track ? 'selected' : ''}`}
                  aria-pressed={name === track}
                  onClick={() => setTrack(name)}
                  key={name}
                >
                  {name === track && (
                    <motion.span
                      className="active-fill"
                      layoutId="event-track"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 480, damping: 38 }}
                    />
                  )}
                  <span>
                    {name} <small>[{String(count).padStart(2, '0')}]</small>
                  </span>
                </button>
              )
            })}
          </div>
          <button className="poster-link text-link" onClick={() => onPosters()}>
            <Images size={16} /> Poster wall
          </button>
        </div>
        <p className="sr-only" role="status">
          {filtered.length} matching events
        </p>
        <div className="event-grid">
          {filtered.map((event) => (
            <motion.button
              className="event-card"
              key={event.id}
              {...touchPress}
              layout={reduced ? false : 'position'}
              layoutDependency={`${track}:${query}`}
              transition={{ layout: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
              onClick={() => onEvent(event)}
              aria-label={`View ${event.name} details`}
            >
              <span className="event-card-top">
                <strong>{event.name}</strong>
                <span className="track-label">{event.discipline}</span>
              </span>
              <span className="card-metadata mono">
                <span>Prize: {money(event.prize)}</span>
                <span>Team: {teamLabel(event)}</span>
                <span>Fee: {money(event.fee)}</span>
              </span>
              <span className="card-description">{event.description}</span>
              <span className="card-bottom">
                <span className={`availability ${event.status === 'Open' ? 'available' : ''}`}>
                  <i />
                  {event.status}
                </span>
                <Diagram event={event} />
                <ArrowRight className="card-arrow" size={16} />
              </span>
            </motion.button>
          ))}
        </div>
        {!filtered.length && (
          <div className="empty-state">
            <Search size={26} />
            <h3>No matching events</h3>
            <p>Try another keyword or search across all tracks.</p>
            <button
              className="outline-button"
              onClick={() => {
                setQuery('')
                setTrack('All')
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
