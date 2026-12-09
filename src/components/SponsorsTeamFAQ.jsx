import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useMotionPreference } from '../useMotionPreference'
import { ArrowRight, CircuitBoard, CodeXml, Flag, Plus, RadioTower } from 'lucide-react'
import { DialogHeading } from './Dialog'

const roles = [
  ['Fest Lead', Flag],
  ['Robotics Track Head', CircuitBoard],
  ['Web & Tech Lead', CodeXml],
  ['Events Coordinator', RadioTower],
]
const faculty = [
  ['Dr. Nagashettappa Biradar', 'Principal, RVITM', 'principal'],
  ['Dr. Manjunatha Prasad', 'Vice Principal · Professor & Head, ECE', 'vice-princi'],
  ['Dr. Madhumathy P', 'Associate Professor · ECE', 'madhumati'],
]
const crew = [
  ['Saumil', 'Events / E-Games'],
  ['Shashwat', 'Events'],
  ['Jai Swaroop', 'Events', 'jaiswaroop'],
  ['Biswadip', 'Website', 'biswa'],
  ['Manas', 'On-ground operations'],
  ['Parth', 'Design'],
  ['Celina', 'Design'],
  ['Vansh', 'Technical'],
  ['Aarya', 'Technical'],
  ['Sagar', 'Coordination'],
  ['Aneesh', 'Finance'],
  ['Shrestha', 'Public relations'],
  ['Manish', 'Cinematography'],
  ['Arijeet', 'Media'],
  ['Jayesh', 'Decor'],
  ['Mitali', 'Decor'],
  ['Rohan', 'Speakers / Hospitality'],
]
const faqs = [
  [
    'Who can participate in RoboFiesta’26?',
    'RoboFiesta is an inter-college festival. Students from other colleges are welcome. Ask the event coordinator about any eligibility requirements for your event.',
  ],
  [
    'Do we need to bring our own hardware?',
    'Bring your own robot for Robo Race and Robo Sumo. Waste Drift uses materials supplied at the event. Check your event brief before packing.',
  ],
  [
    'What are the team sizes and registration fees?',
    'Team sizes range from solo entries to five members, depending on the event. Open an event card for its exact fee, prize pool and team limit.',
  ],
  [
    'Where can we find rules and arena dimensions?',
    'Each event card includes a rule summary and coordinator contact. Robo Race and Robo Sumo also have downloadable official rulebooks with arena specifications. For unpublished details, contact the event desk.',
  ],
  [
    'Is accommodation available for outstation teams?',
    'Festival accommodation is full. Contact the organizers directly if you need help planning your visit.',
  ],
  [
    'Are there separate beginner and advanced tracks?',
    'The festival groups events by subject: Technical, E-Games and Auxiliary. If you are entering for the first time, the coordinator listed on each event can help you check its requirements.',
  ],
]

export function CrewDirectory() {
  return (
    <>
      <DialogHeading label="Tech Fest Council / RVITM">Crew directory</DialogHeading>
      {[
        ['Faculty', faculty],
        ['Core team', crew],
      ].map(([title, list]) => (
        <section key={title} className="crew-group">
          <h3 className="eyebrow">{title}</h3>
          <dl>
            {list.map(([name, role, photo]) => (
              <div key={name}>
                <dt>
                  <img
                    src={`/crew/${photo || name.toLowerCase()}.webp`}
                    width="36"
                    height="36"
                    loading="lazy"
                    alt=""
                  />
                  {name}
                </dt>
                <dd>{role}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  )
}

export default function SponsorsTeamFAQ({ onCrew }) {
  const reduced = useMotionPreference()
  const [open, setOpen] = useState(0)
  return (
    <>
      <section className="sponsor-section">
        <div className="container-lab">
          <div className="section-topline eyebrow">
            <h2>Sponsors &amp; partners</h2>
            <span>Partnerships · RVITM</span>
          </div>
          <div className="sponsor-grid">
            {['Title sponsor', 'Tech partner', 'Community partner'].map((role) => (
              <div key={role} className="sponsor-slot">
                <span>{role} · TBA</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-block team-section" id="team" aria-labelledby="team-title">
        <div className="container-lab">
          <div className="section-topline eyebrow">
            <span>03 / People &amp; operations</span>
            <span>Tech Fest Council</span>
          </div>
          <div className="section-heading-row">
            <h2 className="section-title" id="team-title" tabIndex={-1}>
              Team
            </h2>
            <button className="text-link" onClick={onCrew}>
              Faculty &amp; core team <ArrowRight size={16} />
            </button>
          </div>
          <div className="role-grid">
            {roles.map(([role, Icon], i) => (
              <article className="role-card" key={role}>
                <div>
                  <Icon size={25} strokeWidth={1.5} />
                  <span className="eyebrow">0{i + 1}</span>
                </div>
                <h3>{role}</h3>
                <p className="eyebrow">[TBA]</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="faq-section" aria-labelledby="faq-title">
        <div className="container-lab faq-layout">
          <div>
            <p className="eyebrow section-index">04 / Help desk</p>
            <h2 className="section-title" id="faq-title">
              FAQ
            </h2>
          </div>
          <div>
            {faqs.map(([q, a], i) => (
              <div className="faq-item" key={q}>
                <h3>
                  <button
                    aria-expanded={open === i}
                    aria-controls={`answer-${i}`}
                    onClick={() => setOpen(open === i ? -1 : i)}
                  >
                    <span className="eyebrow">0{i + 1} /</span>
                    <span>{q}</span>
                    <motion.span
                      className="faq-symbol"
                      animate={{ rotate: open === i ? 180 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.18 }}
                    >
                      <Plus size={18} style={{ clipPath: open === i ? 'inset(40% 0)' : 'none' }} />
                    </motion.span>
                  </button>
                </h3>
                <div id={`answer-${i}`}>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.2 }}
                        className="faq-answer"
                      >
                        <p>{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
