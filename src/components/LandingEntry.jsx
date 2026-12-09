import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, interpolate, motion, useMotionValue, useTransform } from 'motion/react'
import { AudioLines } from 'lucide-react'
import { Mark } from './Brand'
import FlightActors, { film } from './FlightActors'
import { useMotionPreference } from '../useMotionPreference'
import { touchPress } from '../touchPress'
import '../styles/entry.css'

// Camera stops measured against the cloud and the towers in the frame-48 sky plate.
const cameraFrames = [film.sky, 30, 36, 40, 44, 48, 56, 64, 86, 125, film.settled]
// Where the live page meets the sky, measured down the left edge of the film.
const liftAt = interpolate(
  [film.lift, 301, 304, 307, 310, 313, 316, 319, 322, 325, film.home],
  [0, 0.027, 0.087, 0.187, 0.338, 0.53, 0.697, 0.819, 0.908, 0.97, 1]
)

function Loader({ onReady, reduced, counting, dissolve }) {
  const readout = useRef(null)
  useEffect(() => {
    if (!counting) return
    const counter = animate(0, 100, {
      duration: reduced ? 0.08 : 0.5,
      ease: 'linear',
      onUpdate: (value) => {
        readout.current.textContent = String(Math.round(value)).padStart(2, '0')
      },
      onComplete: onReady,
    })
    return () => counter.stop()
  }, [onReady, reduced, counting])
  return (
    <motion.div className="entry-loader" aria-hidden={!counting} style={{ opacity: counting ? 1 : dissolve }}>
      <div className="counter-frame mono" role="status" aria-label="Loading flight deck">
        <span ref={readout} aria-hidden="true">
          00
        </span>
      </div>
    </motion.div>
  )
}

export default function LandingEntry({ onFinish, onReveal, handoff, onMascot }) {
  const [phase, setPhase] = useState('load')
  const reduced = useMotionPreference()
  const frame = useMotionValue(film.sky)
  const counterOpacity = useTransform(frame, [film.sky, 36], [1, 0])
  const cameraScale = useTransform(
    frame,
    cameraFrames,
    [0.92, 0.94, 0.963, 0.978, 0.99, 1, 1.016, 1.025, 1.045, 1.079, 1.095]
  )
  const cameraY = useTransform(frame, cameraFrames, [
    '22%',
    '16.5%',
    '9%',
    '5.25%',
    '2.28%',
    '0%',
    '-2.7%',
    '-3.85%',
    '-4.3%',
    '-5.2%',
    '-5.8%',
  ])
  const titleY = useTransform(
    frame,
    [56, 60, 64, 68, 72, 79, 96, 125, film.settled, 414, 417, 420, 423],
    ['110%', '73%', '51%', '36%', '28%', '24%', '17%', '9%', '0%', '0%', '-36%', '-108%', '-192%']
  )
  const titleEdge = useTransform(frame, [56, 60, 64, 68, 72, 79], ['0%', '27%', '49%', '67%', '83%', '108%'])
  const titleScale = useTransform(frame, [56, 79, 96, film.settled], [0.926, 0.946, 0.962, 1])
  const skyLift = useTransform(handoff, (v) => `calc((100dvh - var(--entry-header)) * ${v})`)
  const skyOpacity = useTransform(
    frame,
    [417, 418, film.gone, 424, 427, 430, film.dark],
    [1, 0.974, 0.699, 0.418, 0.212, 0.082, 0]
  )
  const choicesOpacity = useTransform(
    frame,
    [149, 152, 157, 160, 294, 304, film.home, film.bank - 1, film.bank, 402, 408, 413],
    [0, 0.24, 0.94, 1, 1, 0, 0, 0, 1, 1, 0.41, 0]
  )
  const flyOpacity = useTransform(frame, [154, 157, 163], [0, 0.26, 1])
  const flyPointer = useTransform(flyOpacity, (opacity) => (opacity > 0.1 ? 'auto' : 'none'))
  const title = useRef(null)
  const loading = phase === 'load'
  const ready = phase === 'idle'
  const leaving = !loading && !ready && phase !== 'arrival'
  const startSky = useCallback(() => setPhase('arrival'), [])

  useLayoutEffect(() => {
    if (!loading) title.current.focus({ preventScroll: true })
  }, [loading])

  useLayoutEffect(() => {
    let playback, stopLift
    function play(first, last, options = {}) {
      frame.jump(first)
      playback = animate(frame, last, { duration: (last - first) / film.fps, ease: 'linear', ...options })
    }
    switch (phase) {
      case 'load':
        frame.jump(film.sky)
        break
      case 'arrival':
        if (reduced) setPhase('idle')
        else play(film.sky, film.settled, { onComplete: () => setPhase('idle') })
        break
      case 'idle':
        if (reduced) frame.jump(film.loopStart)
        else
          play(Math.max(film.settled, frame.get()), film.hoverEnd, {
            onComplete: () => play(film.loopStart, film.hoverEnd, { repeat: Infinity }),
          })
        break
      case 'enter': {
        const reveal = () => {
          onReveal()
          setPhase('reveal')
        }
        if (reduced) {
          onReveal()
          onFinish()
        } else play(film.launch, film.lift, { onComplete: reveal })
        break
      }
      case 'reveal':
        if (reduced) {
          handoff.jump(1)
          onFinish()
        } else {
          stopLift = frame.on('change', (f) => handoff.set(liftAt(f)))
          play(film.lift, film.home, { onComplete: onFinish })
        }
        break
      case 'fly':
        if (reduced) setPhase('fade')
        else play(film.bank, film.gone, { onComplete: () => setPhase('fade') })
        break
      case 'fade':
        play(film.gone, film.dark, {
          duration: reduced ? 0.08 : (film.dark - film.gone) / film.fps,
          onComplete: () => setPhase('load'),
        })
    }
    return () => {
      playback?.stop()
      stopLift?.()
    }
  }, [phase, reduced, frame, handoff, onReveal, onFinish])

  function choose(next, event) {
    if (!ready) return
    const button = event.currentTarget
    const rect = button.getBoundingClientRect()
    button.style.setProperty('--press-x', event.detail ? `${event.clientX - rect.left}px` : '50%')
    button.style.setProperty('--press-y', event.detail ? `${event.clientY - rect.top}px` : '50%')
    setPhase((current) => (current === 'idle' ? next : current))
  }
  return (
    <div className={`entry-shell ${phase === 'reveal' ? 'departing' : ''}`} data-phase={phase}>
      <motion.section
        className="sky-entry"
        aria-labelledby="flight-title"
        inert={loading || undefined}
        style={{ '--sky-lift': skyLift, opacity: skyOpacity, visibility: loading ? 'hidden' : 'visible' }}
      >
        <div className="sky-backdrop" aria-hidden="true">
          <motion.div className="sky-camera" style={{ scale: cameraScale, y: cameraY }}>
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet="/media/flight/sky-portrait.webp" />
              <img src="/media/flight/sky.webp" width="2048" height="1152" alt="" fetchPriority="high" />
            </picture>
          </motion.div>
        </div>
        <div className="sky-top" aria-hidden="true">
          <span>
            <Mark size={22} /> RVITM · BENGALURU
          </span>
          <span>
            09—10 DEC 2026 <AudioLines size={22} />
          </span>
        </div>
        <div className="flight-heading">
          <motion.h1
            id="flight-title"
            ref={title}
            tabIndex={-1}
            style={{ y: reduced ? 0 : titleY, scale: titleScale, '--cloud-edge': titleEdge }}
          >
            ROBOFIESTA '26
          </motion.h1>
        </div>
        <FlightActors frame={frame} reduced={reduced} />
        <motion.div
          className="flight-actions"
          style={{ opacity: choicesOpacity }}
          onFocusCapture={() => {
            if (phase === 'arrival') {
              frame.jump(film.loopStart)
              setPhase('idle')
            }
          }}
        >
          <button
            type="button"
            className="flight-button enter-button"
            {...touchPress}
            disabled={leaving}
            onClick={(event) => choose('enter', event)}
          >
            LET'S ENTER
          </button>
          <motion.button
            type="button"
            className="flight-button fly-button"
            {...touchPress}
            style={{ opacity: flyOpacity, pointerEvents: ready ? flyPointer : 'none' }}
            disabled={leaving}
            onClick={(event) => choose('fly', event)}
          >
            FLY AROUND
          </motion.button>
        </motion.div>
        <button
          type="button"
          className="greet-pilot"
          aria-label="Greet the flying robot"
          disabled={!ready}
          onClick={onMascot}
        />
      </motion.section>
      {(loading || phase === 'arrival') && (
        <Loader onReady={startSky} reduced={reduced} counting={loading} dissolve={counterOpacity} />
      )}
    </div>
  )
}
