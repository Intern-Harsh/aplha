import {
  AppWindow,
  Bot,
  Box,
  Bug,
  CarFront,
  ChessKnight,
  CircuitBoard,
  CodeXml,
  Compass,
  Crosshair,
  Crown,
  Egg,
  Flag,
  Flame,
  Gamepad2,
  Gavel,
  Goal,
  Recycle,
  Trophy,
} from 'lucide-react'

const icons = {
  'robo-race': CarFront,
  'code-battle': CodeXml,
  'robo-sumo': Bot,
  'build-your-web': AppWindow,
  'bug-squash': Bug,
  ctf: Flag,
  'tech-auction': CircuitBoard,
  'save-the-egg': Egg,
  'waste-drift': Recycle,
  bgmi: Gamepad2,
  valorant: Crosshair,
  'clash-royale': Crown,
  'free-fire': Flame,
  fifa: Goal,
  minecraft: Box,
  chess: ChessKnight,
  moneyball: Trophy,
  'ipl-auction': Gavel,
  'treasure-hunt': Compass,
}

export default function EventIcon({ id, ...props }) {
  const Icon = icons[id]
  return <Icon aria-hidden="true" strokeWidth={1.45} {...props} />
}
