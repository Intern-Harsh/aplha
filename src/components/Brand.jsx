import { Shield, Zap } from 'lucide-react'

export function Mark({ size = 32 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="currentColor">
      <path d="m26 2-15 24h10l-7 20h5l17-27H25l8-17z" />
      <path d="M16 6A20 20 0 0 0 5 33l3-4A16 16 0 0 1 17 11zm16 36a20 20 0 0 0 11-27l-3 4a16 16 0 0 1-9 18z" />
    </svg>
  )
}

export function CampusBadge() {
  return (
    <span className="campus-badge">
      <span className="relative">
        <Shield size={28} strokeWidth={1.4} />
        <Zap className="shield-bolt" size={12} />
      </span>
      <span>
        <strong>RVITM</strong>
        <small>Bengaluru</small>
      </span>
    </span>
  )
}
