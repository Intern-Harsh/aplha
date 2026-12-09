function release({ currentTarget }) {
  currentTarget.removeAttribute('data-touch-pressed')
}

// Mobile browsers can defer :active until touchend. Show feedback on contact and clear it on a scroll.
export const touchPress = {
  onPointerDown({ currentTarget, pointerType, isPrimary }) {
    if (isPrimary && pointerType !== 'mouse') currentTarget.setAttribute('data-touch-pressed', '')
  },
  onPointerUp: release,
  onPointerCancel: release,
  onPointerLeave: release,
}
