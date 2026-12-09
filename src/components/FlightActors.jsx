import { useLayoutEffect, useRef } from 'react'
import shots from '../data/flightFrames.json'
import approach from '../assets/flight/approach.webp'
import hover from '../assets/flight/hover.webp'
import launch from '../assets/flight/launch.webp'
import bank from '../assets/flight/bank.webp'

const sheetUrls = { approach, hover, launch, bank }

// Source frame numbers in the supplied 1280 × 720, 24 fps film.
export const film = {
  fps: 24,
  sky: 26,
  settled: shots.hover.first,
  loopStart: 196,
  hoverEnd: shots.hover.first + shots.hover.frames.length,
  launch: shots.launch.first,
  lift: 298,
  clear: 301,
  home: 328,
  bank: shots.bank.first,
  gone: 421,
  dark: 433,
}

// Each cell records [atlas left, atlas top, width, height, filmed left, filmed top].
const stills = [
  { name: 'pilot-still', cell: [0, 0, 264, 420, 508, 183] },
  { name: 'scout-still', cell: [0, 0, 194, 96, 998, 327] },
]

function shotAt(frame) {
  if (frame >= film.bank) return 'bank'
  if (frame >= film.launch) return 'launch'
  return frame >= film.settled ? 'hover' : 'approach'
}

// Map the available travel between the two edges, even on a narrower screen.
function axisCenter(start, visible, drawn, filmSize, viewport, scale) {
  const travel = viewport - visible * scale
  let center = (start / (filmSize - visible)) * travel + (visible * scale) / 2
  // A fallback still is untrimmed: keep the portion outside the filmed frame offscreen.
  const overhang = (Math.max(0, drawn - visible) * scale) / 2
  if (start === 0) center -= overhang
  else if (start + visible === filmSize) center += overhang
  return center
}

function centerOf({ track, cell }, width, height, scale) {
  const [, , w, h, x, y] = track
  return {
    x: axisCenter(x, w, cell[2], 1280, width, scale),
    y: axisCenter(y, h, cell[3], 720, height, scale),
  }
}

function renderer(canvas, actor) {
  const ctx = canvas.getContext('2d')
  const cells = Object.values(shots).flatMap((shot) => shot.frames.map((pair) => pair[actor]).filter(Boolean))
  cells.push(stills[actor].cell)
  // Allocate once. Changing canvas dimensions every frame reallocates its bitmap on mobile.
  canvas.width = Math.max(...cells.map((cell) => cell[2]))
  canvas.height = Math.max(...cells.map((cell) => cell[3]))
  let previous, join

  function paint({ image, cell }, opacity) {
    const [u, v, w, h] = cell
    ctx.globalAlpha = opacity
    ctx.drawImage(
      image,
      u,
      v,
      w,
      h,
      Math.floor((canvas.width - w) / 2),
      Math.floor((canvas.height - h) / 2),
      w,
      h
    )
  }

  return (pose, frame, width, height) => {
    canvas.hidden = !pose
    if (!pose) {
      previous = join = null
      return
    }
    if (previous && previous.shot === 'hover' && (pose.shot !== 'hover' || frame < previous.frame)) {
      // A click can interrupt any hover pose. Carry its position and silhouette across the cut.
      join = { from: previous, to: pose, first: frame }
    }
    const scale = Math.min(height / 720, width / (actor === 0 ? 432 : 900))
    const center = centerOf(pose, width, height, scale)
    const mix = join ? Math.min(1, (frame - join.first) / 4) : 1
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (mix < 1) {
      const from = centerOf(join.from, width, height, scale)
      const to = centerOf(join.to, width, height, scale)
      center.x += (from.x - to.x) * (1 - mix)
      center.y += (from.y - to.y) * (1 - mix)
      paint(join.from, 1 - mix)
      ctx.globalCompositeOperation = 'lighter'
    } else join = null
    paint(pose, mix)
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    const [, , w, h] = pose.cell
    const left = center.x - (Math.floor((canvas.width - w) / 2) + w / 2) * scale
    const top = center.y - (Math.floor((canvas.height - h) / 2) + h / 2) * scale
    canvas.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scale})`
    previous = { ...pose, frame }
  }
}

export default function FlightActors({ frame, reduced }) {
  const stage = useRef(null),
    pilot = useRef(null),
    scout = useRef(null)
  useLayoutEffect(() => {
    const render = [renderer(pilot.current, 0), renderer(scout.current, 1)]
    const images = new Map()
    let active = true,
      lastFrame = -1
    let { clientWidth: width, clientHeight: height } = stage.current

    function draw(force = false) {
      const f = Math.floor(frame.get())
      if (f === lastFrame && !force) return
      lastFrame = f
      const name = shotAt(f)
      const shot = shots[name]
      const index = name === 'hover' ? Math.min(f - shot.first, shot.frames.length - 1) : f - shot.first
      render.forEach((drawActor, actor) => {
        const still = stills[actor]
        const track = reduced && f >= film.settled ? still.cell : shot.frames[index]?.[actor]
        const sheet = !reduced && images.get(name)
        const onlyExhaust =
          !reduced && ((name === 'launch' && f >= film.clear) || (name === 'bank' && f >= film.gone))
        const image = sheet || (!onlyExhaust && images.get(still.name))
        const pose = track && image ? { track, image, cell: sheet ? track : still.cell, shot: name } : null
        drawActor(pose, f, width, height)
      })
    }

    const observer = new ResizeObserver(([{ contentRect }]) => {
      width = contentRect.width
      height = contentRect.height
      draw(true)
    })
    observer.observe(stage.current)
    const stop = frame.on('change', () => draw())
    const names = stills.map((still) => still.name)
    if (!reduced) names.push('approach', 'hover', 'launch', 'bank')
    for (const name of names) {
      const image = new Image()
      image.decoding = 'async'
      if (name === 'launch' || name === 'bank') image.fetchPriority = 'low'
      image.src = sheetUrls[name] ?? `/media/flight/${name}.webp`
      image
        .decode()
        .then(() => {
          if (active) {
            images.set(name, image)
            draw(true)
          }
        })
        .catch(() => {
          /* Still artwork follows the same path if a motion sheet is unavailable. */
        })
    }
    draw()
    return () => {
      active = false
      stop()
      observer.disconnect()
    }
  }, [frame, reduced])
  return (
    <div className="flight-actors" aria-hidden="true" ref={stage}>
      <canvas ref={scout} className="scout-drone" hidden />
      <canvas ref={pilot} className="pilot-flight" hidden />
    </div>
  )
}
