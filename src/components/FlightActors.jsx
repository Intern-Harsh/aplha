import { useLayoutEffect, useRef } from 'react'
import { interpolate, motion } from 'motion/react'

// Coordinates and frame numbers are in the reference film's 1280 × 720, 24 fps space.
// Each sheet keeps the pose relative to a pivot, so the flight path can fit a different viewport.
export const film = {
  fps: 24,
  sky: 26,
  settled: 152,
  hoverEnd: 212,
  launch: 276,
  clear: 301,
  bank: 396,
  gone: 422,
}

function path(points) {
  const frames = points.map(([frame]) => frame)
  return {
    x: interpolate(
      frames,
      points.map(([, x]) => x)
    ),
    y: interpolate(
      frames,
      points.map(([, , y]) => y)
    ),
  }
}

const pilotPath = path([
  [100, -187, 400],
  [112, 190, 400],
  [116, 308, 398],
  [120, 417, 398],
  [124, 507, 394],
  [128, 566, 391],
  [132, 604, 387],
  [136, 621, 385],
  [144, 637, 386],
  [152, 640, 388],
  [212, 640, 388],
  [276, 640, 390],
  [279, 640, 385],
  [282, 640, 369],
  [285, 640, 328],
  [288, 640, 256],
  [291, 640, 153],
  [294, 640, 52],
  [297, 640, -59],
  [301, 640, -265],
  [396, 640, 390],
  [400, 647, 388],
  [403, 659, 383],
  [406, 686, 377],
  [409, 763, 376],
  [412, 875, 362],
  [415, 1050, 348],
  [418, 1260, 323],
  [422, 1580, 298],
])
const scoutPath = path([
  [113, 1400, 423],
  [120, 1280, 422],
  [128, 1188, 417],
  [136, 1133, 412],
  [152, 1080, 400],
  [170, 1076, 385],
  [196, 1095, 375],
  [212, 1090, 378],
  [276, 1095, 375],
  [283, 1097, 371],
  [290, 1128, 324],
  [295, 1170, 247],
  [301, 1390, 116],
  [396, 1095, 375],
  [422, 1102, 380],
])

function sheet(name, width, height, pivotX, pivotY, columns = 1, count = 1, first = 0, stride = 1) {
  return { name, width, height, pivotX, pivotY, columns, count, first, stride }
}
const approach = sheet('approach', 344, 410, 172, 205, 7, 41, 112)
const hover = sheet('hover', 264, 420, 132, 205, 6, 31, 152, 2)
const launch = sheet('launch', 304, 480, 152, 214, 5, 10, 276)
const bank = sheet('bank', 544, 426, 332, 211, 5, 16, 396)
const scout = sheet('scout', 194, 96, 97, 48, 6, 18)
const pilotStill = sheet('pilot-still', 264, 420, 132, 205)
const scoutStill = sheet('scout-still', 194, 96, 97, 48)

function pilotShot(frame) {
  if (frame >= film.bank) return bank
  if (frame >= film.launch) return launch
  return frame >= film.settled ? hover : approach
}

function blit(context, { sheet, image, index }, x = 0, y = 0) {
  const { width, height, columns } = sheet
  context.drawImage(
    image,
    (index % columns) * width,
    Math.floor(index / columns) * height,
    width,
    height,
    x,
    y,
    width,
    height
  )
}

function spriteRenderer(canvas) {
  const context = canvas.getContext('2d')
  let last, outgoing
  return (pose, frame, x, y, scale) => {
    const { sheet, index } = pose
    const left = x - sheet.pivotX * scale
    const top = y - sheet.pivotY * scale
    canvas.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scale})`
    if (last?.sheet === sheet && last.index === index) return
    if (last?.sheet !== sheet) {
      // A choice can interrupt the hover at any pose. Blend its last frame into ignition.
      outgoing = sheet === launch || sheet === bank ? last : null
      canvas.width = sheet.width
      canvas.height = sheet.height
    }
    context.clearRect(0, 0, sheet.width, sheet.height)
    const mix = outgoing ? Math.min(1, (frame - sheet.first) / 4) : 1
    if (mix < 1) {
      context.globalAlpha = 1 - mix
      blit(context, outgoing, sheet.pivotX - outgoing.sheet.pivotX, sheet.pivotY - outgoing.sheet.pivotY)
      context.globalCompositeOperation = 'lighter'
    } else outgoing = null
    context.globalAlpha = mix
    blit(context, pose)
    context.globalAlpha = 1
    context.globalCompositeOperation = 'source-over'
    last = pose
  }
}

export default function FlightActors({ frame, reduced, x, y }) {
  const stage = useRef(null),
    pilot = useRef(null),
    drone = useRef(null)
  useLayoutEffect(() => {
    const paintPilot = spriteRenderer(pilot.current)
    const paintDrone = spriteRenderer(drone.current)
    const images = new Map()
    let active = true,
      width = stage.current.clientWidth,
      height = stage.current.clientHeight,
      hoverFrame = film.settled

    function pose(shot, fallback, index) {
      const sheet = images.has(shot) ? shot : fallback
      return { sheet, image: images.get(sheet), index: sheet === fallback ? 0 : index }
    }
    function draw() {
      const f = frame.get()
      const shot = pilotShot(f)
      if (shot === hover) hoverFrame = f
      // Begin either exit at the actual hover position, then join the filmed path over eight frames.
      const blend = shot === launch || shot === bank ? Math.max(0, 1 - (f - shot.first) / 8) : 0
      function position(axis) {
        return axis(f) + (blend ? (axis(hoverFrame) - axis(shot.first)) * blend : 0)
      }
      const index = Math.max(0, Math.min(shot.count - 1, Math.floor((f - shot.first) / shot.stride)))
      const robot = pose(shot, pilotStill, index)
      const rotorFrame = Math.floor((performance.now() * film.fps) / 1000) % scout.count
      const companion = pose(scout, scoutStill, rotorFrame)
      pilot.current.hidden = f < 100 || !robot.image
      drone.current.hidden = f < 113 || !companion.image
      if (!pilot.current.hidden) {
        const scale = Math.min(height / 720, width / 432)
        // Allow room for the entire silhouette and plume to clear even a narrow phone.
        const travel = Math.max(width / 1280, (width / 2 + scale * 332) / 940)
        paintPilot(
          robot,
          f,
          width / 2 + (position(pilotPath.x) - 640) * travel,
          (position(pilotPath.y) * height) / 720,
          scale
        )
      }
      if (!drone.current.hidden) {
        paintDrone(
          companion,
          f,
          (position(scoutPath.x) * width) / 1280,
          (position(scoutPath.y) * height) / 720,
          Math.min(height / 720, width / 900)
        )
      }
    }
    const observer = new ResizeObserver(([{ contentRect }]) => {
      width = contentRect.width
      height = contentRect.height
      draw()
    })
    observer.observe(stage.current)
    const stop = frame.on('change', draw)
    const sheets = reduced
      ? [pilotStill, scoutStill]
      : [pilotStill, scoutStill, approach, scout, hover, launch, bank]
    for (const sheet of sheets) {
      const image = new Image()
      image.decoding = 'async'
      if (sheet === launch || sheet === bank) image.fetchPriority = 'low'
      image.src = `/media/flight/${sheet.name}.webp`
      image
        .decode()
        .then(() => {
          if (active) {
            images.set(sheet, image)
            draw()
          }
        })
        .catch(() => {
          /* A late or unavailable motion sheet falls back to the resting pose. */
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
    <motion.div className="flight-actors" aria-hidden="true" ref={stage} style={{ x, y }}>
      <canvas ref={drone} className="scout-drone" hidden />
      <canvas ref={pilot} className="pilot-flight" hidden />
    </motion.div>
  )
}
