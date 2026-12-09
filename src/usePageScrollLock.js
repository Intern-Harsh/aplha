import { useLayoutEffect } from 'react'

export function usePageScrollLock(locked = true) {
  useLayoutEffect(() => {
    if (!locked) return
    const body = document.body
    const { overflow, paddingInlineEnd } = body.style
    // Classic scrollbars take up layout space; overlay scrollbars take up none.
    const gutter = window.innerWidth - document.documentElement.clientWidth
    if (gutter > 0) {
      const padding = parseFloat(getComputedStyle(body).paddingInlineEnd)
      body.style.paddingInlineEnd = `${padding + gutter}px`
    }
    body.style.overflow = 'hidden'
    return () => {
      body.style.overflow = overflow
      body.style.paddingInlineEnd = paddingInlineEnd
    }
  }, [locked])
}
