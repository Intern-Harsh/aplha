import {
  ArrowUpRight,
  Egg,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Vault,
} from 'lucide-react'
import { contact } from '../data/eventsData'
import { Mark } from './Brand'
import { DialogHeading } from './Dialog'

export function EggVault({ cards, onReset }) {
  return (
    <>
      <DialogHeading label="Festival collection / Egg Vault">Egg Vault</DialogHeading>
      <p className="form-intro">
        Discoveries stay in this browser. Find the chest or greet the mascot three times to collect both
        cards.
      </p>
      <div className="vault-grid">
        {[
          ['operator', 'Hello, Operator', 'Training egg', 'The mascot has greeted you back.'],
          ['chest', 'Treasure Keeper', 'Treasure egg', 'You found the hidden RoboFiesta chest.'],
        ].map(([id, title, label, text]) => (
          <article className={`vault-card ${cards[id] ? 'unlocked' : ''}`} key={id}>
            <Egg size={30} />
            <p className="eyebrow">{cards[id] ? label : 'Undiscovered'}</p>
            <h3>{cards[id] ? title : 'Locked card'}</h3>
            <p>
              {cards[id]
                ? text
                : id === 'operator'
                  ? 'Try greeting the hero robot.'
                  : 'Look between the schedule and sponsors.'}
            </p>
            {cards[id] && <small className="mono">{cards[id].serial}</small>}
          </article>
        ))}
      </div>
      <p className="fine-note">{Object.keys(cards).length} of 2 discovered</p>
      {Object.keys(cards).length > 0 && (
        <button className="text-link" onClick={onReset}>
          Reset collection
        </button>
      )}
    </>
  )
}

export default function Footer({ onVault, navigate }) {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="container-lab">
        <div className="section-topline eyebrow">
          <span>05 / Contact &amp; venue</span>
          <span>RVITM · Bengaluru</span>
        </div>
        <div className="footer-grid">
          <div>
            <h2 className="section-title" id="contact-title" tabIndex={-1}>
              Contact
            </h2>
            <p className="footer-intro">Questions about an event or your visit?</p>
            <a className="primary-button" href={`mailto:${contact.email}?subject=RoboFiesta%2726%20enquiry`}>
              Contact Organizers <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="venue-box">
            <p className="eyebrow">
              <MapPin size={15} /> Venue
            </p>
            <address>
              <strong>RVITM</strong> · {contact.address}
            </address>
            <a href={contact.maps} className="text-link" target="_blank" rel="noreferrer">
              OPEN IN MAPS <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="contact-links">
            <p className="eyebrow">Direct channels</p>
            <a href={`tel:+91${contact.phone}`}>
              <Phone size={15} />
              Coordinator · {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={15} />
              {contact.email}
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              <Instagram size={15} />
              Instagram <ArrowUpRight size={12} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} />
              LinkedIn <ArrowUpRight size={12} />
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={15} />
              Join Participant WhatsApp Group <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
        <div className="footer-navigation">
          <a
            href="/#home"
            onClick={(e) => {
              e.preventDefault()
              navigate('home')
            }}
            className="wordmark"
          >
            <Mark size={26} />
            ROBOFIESTA’26
          </a>
          <nav aria-label="Footer navigation">
            {['Home', 'Events', 'Schedule', 'Team', 'Contact'].map((label) => (
              <a
                key={label}
                href={`/#${label.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(label.toLowerCase())
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-end eyebrow">
          <span>Made for makers · Tech Fest Council · Bengaluru, India</span>
          <button className="small-pill" onClick={onVault}>
            <Vault size={13} /> Egg Vault
          </button>
          <span>© 2026 RoboFiesta</span>
        </div>
      </div>
    </footer>
  )
}
