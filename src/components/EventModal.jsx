import { ArrowRight, BookOpen, Images, Phone } from 'lucide-react'
import { money, tba, teamLabel, timing, timingNote } from '../data/eventsData'
import { DialogHeading } from './Dialog'

export default function EventModal({ event, onRegister, onPosters }) {
  return (
    <>
      <DialogHeading label={`RoboFiesta’26 // ${event.discipline} challenge`}>{event.name}</DialogHeading>
      <div className="detail-tokens mono">
        {[
          ['Timing', timing(event)],
          ['Team size', teamLabel(event)],
          ['Fee', money(event.fee)],
          ['Prize pool', money(event.prize)],
        ].map(([key, value]) => (
          <span key={key}>
            <b>{key}</b> {value}
          </span>
        ))}
      </div>
      <p className="detail-description">{event.description}</p>
      <h3 className="eyebrow">Event rules</h3>
      <ul className="rule-list">
        {event.rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
      <div className="detail-resources">
        {event.rulebook && (
          <a href={event.rulebook} target="_blank" rel="noreferrer" className="text-link">
            <BookOpen size={16} /> Official rulebook (PDF)
          </a>
        )}
        <button className="text-link" onClick={() => onPosters(event.id)}>
          <Images size={16} /> View official poster
        </button>
      </div>
      <div className="coordinator-line">
        <p>
          Event Coordinator:{' '}
          {event.coordinator ? (
            <a href={`tel:+91${event.coordinator[1]}`}>
              {event.coordinator[0]} · {event.coordinator[1]} <Phone size={12} />
            </a>
          ) : (
            tba
          )}
        </p>
        <p>Venue: {event.venue} · RVITM</p>
        {event.desk.length > 0 && (
          <details>
            <summary>Student event desk</summary>
            {event.desk.map(([name, phone]) => (
              <p key={phone}>
                <a href={`tel:+91${phone}`}>
                  {name} · {phone}
                </a>
              </p>
            ))}
          </details>
        )}
      </div>
      <p className="fine-note">{timingNote}</p>
      <p className="availability-note">
        <span className={`availability ${event.status === 'Open' ? 'available' : ''}`}>
          <i />
          {event.status}
        </span>
        {event.status === 'Sold Out' &&
          'Official bookings are closed. You can still create a local preview pass.'}
      </p>
      <button className="primary-button full" onClick={() => onRegister(event.id)}>
        Register Now <ArrowRight size={18} />
      </button>
    </>
  )
}
