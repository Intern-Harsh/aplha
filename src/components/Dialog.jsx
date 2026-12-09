import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { X } from 'lucide-react'
import { useMotionPreference } from '../useMotionPreference'
import { usePageScrollLock } from '../usePageScrollLock'

export default function Dialog({ view, wide, onClose, children }) {
  const ref = useRef(null)
  const reduced = useMotionPreference()
  const [closing, setClosing] = useState(false)
  function dismiss() {
    if (reduced) onClose()
    else setClosing(true)
  }
  usePageScrollLock()
  useLayoutEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])
  useLayoutEffect(() => {
    const dialog = ref.current
    setClosing(false)
    dialog.scrollTop = 0
    const target = dialog.querySelector('[data-initial-focus]') || dialog.querySelector('#dialog-title')
    target?.focus({ preventScroll: true })
  }, [view])
  return (
    <motion.dialog
      ref={ref}
      className={`lab-dialog ${wide ? 'wide-dialog' : ''} ${view === 'menu' ? 'drawer-dialog' : ''}`}
      aria-labelledby="dialog-title"
      data-closing={closing || undefined}
      initial={reduced ? false : 'closed'}
      animate={closing ? 'closed' : 'open'}
      variants={{
        closed: { opacity: 0, y: reduced ? 0 : 'var(--dialog-travel)' },
        open: { opacity: 1, y: '0px' },
      }}
      transition={{ duration: reduced ? 0 : closing ? 0.14 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={(state) => {
        if (closing && state === 'closed') onClose()
      }}
      onKeyDownCapture={(event) => {
        if (closing) {
          event.preventDefault()
          event.stopPropagation()
        }
      }}
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const r = ref.current.getBoundingClientRect()
        if (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
          dismiss()
      }}
    >
      <button type="button" className="dialog-close icon-button" aria-label="Close dialog" onClick={dismiss}>
        <X size={21} />
      </button>
      {children}
    </motion.dialog>
  )
}

export function DialogHeading({ label, children }) {
  return (
    <header className="dialog-heading">
      <p className="eyebrow">{label}</p>
      <h2 id="dialog-title" tabIndex={-1}>
        {children}
      </h2>
    </header>
  )
}
