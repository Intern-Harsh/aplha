import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { AudioLines } from 'lucide-react'
import { Mark } from './Brand'
import FlightActors, { film } from './FlightActors'
import { useMotionPreference } from '../useMotionPreference'
import '../styles/entry.css'

// Camera stops measured against the cloud and the towers in the frame-48 sky plate.
const cameraFrames = [film.sky, 30, 36, 40, 44, 48, 56, 64, 86, 125, film.settled]

function Loader({ onReady, reduced }) {
  const readout = useRef(null)
  useEffect(() => {
    const counter = animate(0, 100, {
      duration: reduced ? 0.08 : 0.5,
      ease: 'linear',
      onUpdate: (value) => {
        readout.current.textContent = String(Math.round(value)).padStart(2, '0')
      },
      onComplete: onReady,
    })
    return () => counter.stop()
  }, [onReady, reduced])
  return (
    <motion.div
      className="entry-loader"
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.08 : 0.38 }}
    >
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
    [56, 60, 64, 68, 72, 79, 96, 125, film.settled],
    ['110%', '73%', '51%', '36%', '28%', '24%', '17%', '9%', '0%']
  )
  const titleEdge = useTransform(frame, [56, 60, 64, 68, 72, 79], ['0%', '27%', '49%', '67%', '83%', '108%'])
  const titleScale = useTransform(frame, [56, 79, 96, film.settled], [0.926, 0.946, 0.962, 1])
  const skyTransform = useTransform(
    handoff,
    (v) => `translate3d(0, calc((var(--entry-header) - 100dvh) * ${v}), 0)`
  )
  const x = useSpring(0, { stiffness: 100, damping: 22 })
  const y = useSpring(0, { stiffness: 100, damping: 22 })
  const title = useRef(null)
  const loading = phase === 'load'
  const ready = phase === 'idle'
  const leaving = !loading && !ready && phase !== 'arrival'
  const startSky = useCallback(() => setPhase('arrival'), [])

  useLayoutEffect(() => {
    if (!loading) title.current.focus({ preventScroll: true })
  }, [loading])

  useLayoutEffect(() => {
    let playback
    function play(first, last, onComplete) {
      frame.jump(first)
      return animate(frame, last, { duration: (last - first) / film.fps, ease: 'linear', onComplete })
    }
    switch (phase) {
      case 'load':
        frame.jump(film.sky)
        break
      case 'arrival':
        if (reduced) setPhase('idle')
        else playback = play(film.sky, film.settled, () => setPhase('idle'))
        break
      case 'idle':
        frame.jump(reduced ? 196 : film.settled)
        if (!reduced)
          playback = animate(frame, film.hoverEnd, {
            duration: (film.hoverEnd - film.settled) / film.fps,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'reverse',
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
        } else playback = play(film.launch, film.clear, reveal)
        break
      }
      case 'reveal':
        playback = animate(handoff, 1, {
          duration: reduced ? 0 : 1.04,
          ease: [0.45, 0, 0.22, 1],
          onComplete: onFinish,
        })
        break
      case 'fly':
        if (reduced) setPhase('fade')
        else playback = play(film.bank, film.gone, () => setPhase('fade'))
        break
    }
    return () => playback?.stop()
  }, [phase, reduced, frame, handoff, onReveal, onFinish])

  function choose(next) {
    if (!ready) return
    x.set(0)
    y.set(0)
    setPhase((current) => (current === 'idle' ? next : current))
  }
  function trackPointer(event) {
    if (!ready || reduced || event.pointerType !== 'mouse') return
    x.set((event.clientX / window.innerWidth - 0.5) * 9)
    y.set((event.clientY / window.innerHeight - 0.5) * 6)
  }
  return (
    <div className={`entry-shell ${phase === 'reveal' ? 'departing' : ''}`} data-phase={phase}>
      <motion.section
        className="sky-entry"
        aria-labelledby="flight-title"
        inert={loading || undefined}
        style={{ transform: skyTransform, visibility: loading ? 'hidden' : 'visible' }}
        initial={false}
        animate={phase === 'fade' ? 'charcoal' : 'sky'}
        variants={{ sky: { opacity: 1 }, charcoal: { opacity: 0 } }}
        transition={{ duration: reduced ? 0.08 : 0.44, ease: 'easeInOut' }}
        onAnimationComplete={(target) => {
          if (target === 'charcoal' && phase === 'fade') setPhase('load')
        }}
        onPointerMove={trackPointer}
        onPointerLeave={() => {
          x.set(0)
          y.set(0)
        }}
      >
        <motion.div className="sky-camera" style={{ scale: cameraScale, y: cameraY }} aria-hidden="true">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet="/media/flight/sky-portrait.webp" />
            <img src="/media/flight/sky.webp" width="2048" height="1152" alt="" fetchPriority="high" />
          </picture>
          <div className="sky-clouds" />
        </motion.div>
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
            style={{ y: titleY, scale: titleScale, '--cloud-edge': titleEdge }}
          >
            ROBOFIESTA '26
          </motion.h1>
        </div>
        <FlightActors frame={frame} reduced={reduced} x={x} y={y} />
        <motion.div
          className="flight-actions"
          initial={false}
          animate={{ opacity: ready ? 1 : 0, y: ready || reduced ? 0 : 6 }}
          transition={{
            duration: reduced ? 0 : 0.36,
            delay: phase === 'enter' ? 0.65 : phase === 'fly' ? 0.23 : 0,
          }}
          onFocusCapture={() => {
            if (phase === 'arrival') setPhase('idle')
          }}
        >
          <button
            type="button"
            className="flight-button enter-button"
            disabled={leaving}
            onClick={() => choose('enter')}
          >
            LET'S ENTER
          </button>
          <motion.button
            type="button"
            className="flight-button fly-button"
            initial={false}
            animate={{ opacity: loading || phase === 'arrival' ? 0 : 1 }}
            transition={{ duration: reduced ? 0 : 0.32, delay: ready && !reduced ? 0.14 : 0 }}
            disabled={leaving}
            onClick={() => choose('fly')}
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
      <AnimatePresence initial={false}>
        {loading && <Loader key="counter" onReady={startSky} reduced={reduced} />}
      </AnimatePresence>
    </div>
  )
}
