import { useState } from 'react'
import { motion } from 'motion/react'
import { useMotionPreference } from '../useMotionPreference'
import { Box, Check, Compass, MapPin, RotateCcw } from 'lucide-react'

const tiles = Array.from({ length: 12 }, (_, i) => `${'ABC'[Math.floor(i / 4)]}${(i % 4) + 1}`)
const newBoard = () => ({ chest: Math.floor(Math.random() * tiles.length), moves: [] })

export default function TreasureHunt({ onFind }) {
  const [board, setBoard] = useState(newBoard)
  const reduced = useMotionPreference(),
    won = board.moves.includes(board.chest)
  function reveal(index) {
    if (won || board.moves.includes(index)) return
    setBoard({ ...board, moves: [...board.moves, index] })
    if (index === board.chest) onFind()
  }
  return (
    <section className="hunt-section">
      <div className="hunt-panel container-lab">
        <div>
          <p className="eyebrow">
            <Compass size={16} /> Between events
          </p>
          <h2>Hunt for Treasure</h2>
          <p>Click / tap a tile to find the hidden RoboFiesta chest.</p>
          <div className="hunt-controls">
            <button className="outline-button" onClick={() => setBoard(newBoard())}>
              <RotateCcw size={15} /> New Hunt
            </button>
            <span className="eyebrow">Moves / {String(board.moves.length).padStart(2, '0')}</span>
          </div>
          <p role="status" className="hunt-status">
            {won
              ? `Chest found at ${tiles[board.chest]}! Your Egg Vault has a new discovery.`
              : board.moves.length
                ? `${tiles[board.moves.at(-1)]} is clear. Try another tile.`
                : 'Twelve tiles. One chest.'}
          </p>
        </div>
        <div className="hunt-grid" role="group" aria-label="Treasure search tiles">
          {tiles.map((tile, i) => {
            const open = board.moves.includes(i),
              found = open && i === board.chest
            return (
              <button
                key={i}
                className={`hunt-tile ${open ? 'revealed' : ''} ${found ? 'found' : ''}`}
                aria-label={`${tile}: ${found ? 'treasure found' : open ? 'searched' : 'search tile'}`}
                aria-disabled={open || won}
                onClick={() => reveal(i)}
              >
                <motion.span
                  className="tile-turn"
                  aria-hidden="true"
                  initial={false}
                  animate={{ rotateY: open ? 180 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.32, ease: 'easeInOut' }}
                >
                  <span className="tile-face">
                    <MapPin size={14} />
                    <small>{tile}</small>
                  </span>
                  <span className="tile-face tile-back">
                    {found ? <Box size={22} /> : <Check size={15} />}
                    <small>{tile}</small>
                  </span>
                </motion.span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
