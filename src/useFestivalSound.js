import { useEffect, useRef, useState } from 'react'

// Create audio only after the first opt-in. The festival's six chiptunes share one player.
export function useFestivalSound(view) {
  const [sound, setSound] = useState(false)
  const player = useRef(null),
    context = useRef(null),
    track = useRef(1)
  const mode = view === 'register' ? 'registration' : view === 'vault' ? 'card' : 'playlist'
  function toggleSound() {
    if (!sound) {
      player.current ||= new Audio()
      player.current.volume = 0.16
      try {
        context.current ||= new AudioContext()
        context.current.resume().catch(() => {})
      } catch {
        /* Music still works without synthesis. */
      }
    }
    setSound(!sound)
  }
  useEffect(() => {
    const audio = player.current
    if (!audio || !sound) return
    function play() {
      const file = mode === 'playlist' ? `track-${track.current}` : mode
      audio.src = `/audio/${file}.mp3`
      audio.loop = mode !== 'playlist'
      audio.play().catch(() => {})
    }
    function next() {
      track.current = (track.current % 6) + 1
      play()
    }
    function tick(e) {
      const ctx = context.current
      if (!ctx || ctx.state !== 'running' || !e.target.closest?.('button, a, summary, label')) return
      const note = ctx.createOscillator(),
        gain = ctx.createGain()
      note.type = 'sine'
      note.frequency.setValueAtTime(520, ctx.currentTime)
      note.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.045)
      gain.gain.setValueAtTime(0.025, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06)
      note.connect(gain).connect(ctx.destination)
      note.start()
      note.stop(ctx.currentTime + 0.065)
    }
    function visibility() {
      if (document.hidden) audio.pause()
      else audio.play().catch(() => {})
    }
    play()
    audio.addEventListener('ended', next)
    document.addEventListener('click', tick)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      audio.pause()
      audio.removeEventListener('ended', next)
      document.removeEventListener('click', tick)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [sound, mode])
  return { sound, toggleSound }
}
