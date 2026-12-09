import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, CheckCheck, ChevronDown, Phone, Ticket } from 'lucide-react'
import { contact, eventById, events, teamLabel } from '../data/eventsData'
import { DialogHeading } from './Dialog'

const prefix = 'rf26:pass:'
const fields = [
  { key: 'fullName', label: 'Full name', autoComplete: 'name', maxLength: 100 },
  { key: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254 },
  {
    key: 'phone',
    label: '10-digit phone',
    type: 'tel',
    inputMode: 'numeric',
    autoComplete: 'tel-national',
    maxLength: 10,
  },
  { key: 'college', label: 'College / organization', autoComplete: 'organization', maxLength: 180 },
]

function getSavedPasses() {
  const passes = []
  try {
    for (const key of Object.keys(localStorage).filter((key) => key.startsWith(prefix))) {
      try {
        const pass = JSON.parse(localStorage.getItem(key))
        if (
          pass?.id &&
          typeof pass.fullName === 'string' &&
          Array.isArray(pass.events) &&
          pass.events.every((id) => typeof id === 'string')
        )
          passes.push(pass)
      } catch {
        /* A damaged record must not hide the other passes. */
      }
    }
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return passes.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
}

function teamLimits(selected) {
  return {
    min: Math.max(1, ...selected.map((event) => event.minTeam)),
    max: selected.length
      ? Math.min(...selected.map((event) => event.maxTeam))
      : Math.max(...events.map((event) => event.maxTeam)),
  }
}

function validate(values, selected, { min, max }) {
  const errors = {}
  if (values.fullName.trim().length < 2) errors.fullName = 'Enter your full name (at least two characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!/^\d{10}$/.test(values.phone)) errors.phone = 'Enter exactly 10 digits, without a country code.'
  if (values.college.trim().length < 2) errors.college = 'Enter your college or organization.'
  if (!selected.length) errors.events = 'Choose at least one event.'
  const size = Number(values.teamSize)
  if (!Number.isInteger(size) || size < min || size > max)
    errors.teamSize =
      max === min
        ? `Choose a team size of ${min} for this selection.`
        : `Choose ${min}–${max} members for this selection.`
  if (size > 1 && values.teamName.trim().length < 2)
    errors.teamName = 'Enter a team name (at least two characters).'
  return errors
}

function Pass({ pass, saved, onAnother }) {
  const frame = useRef(null)
  useEffect(() => {
    frame.current.closest('dialog').scrollTop = 0
    frame.current.querySelector('h2').focus({ preventScroll: true })
  }, [])
  return (
    <div ref={frame} className="pass-view">
      <DialogHeading label="Registration / confirmation">Registration pass</DialogHeading>
      <div className="printed-pass">
        <div className="pass-band">
          <Ticket size={18} />
          <span>ROBOFIESTA’26</span>
          <span>9–10 DEC</span>
        </div>
        <div className="pass-body">
          <p className="confirmed-tag">
            <CheckCheck size={17} />
            {pass.preview ? 'Confirmed · Preview pass' : 'Confirmed registration'}
          </p>
          <h3>{pass.fullName}</h3>
          <p>{pass.college}</p>
          <dl className="pass-details">
            <div>
              <dt>Pass ID</dt>
              <dd>{pass.id}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>
                {pass.teamName || 'Individual entry'} · {pass.teamSize}{' '}
                {pass.teamSize === 1 ? 'member' : 'members'}
              </dd>
            </div>
            <div>
              <dt>Events</dt>
              <dd>{pass.events.map((id) => eventById[id]?.name || id).join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="fine-note">
        {saved ? 'Saved in this browser.' : 'Browser storage is unavailable. Keep a copy of your pass ID.'}{' '}
        {pass.preview
          ? 'Official bookings for the selected events are closed. This preview does not reserve a seat.'
          : 'This device stores the registration. Contact the organizers to verify admission.'}
      </p>
      <a className="primary-button full" href={contact.whatsapp} target="_blank" rel="noreferrer">
        Join Participant WhatsApp Group <ArrowUpRight size={18} />
      </a>
      <div className="pass-links">
        <a href={`tel:+91${contact.phone}`} className="text-link">
          <Phone size={14} /> Coordinator · {contact.phone}
        </a>
        <button className="text-link" onClick={onAnother}>
          Back to registration
        </button>
      </div>
    </div>
  )
}

export default function RegistrationModal({ initialId }) {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    events: eventById[initialId] ? [initialId] : [],
    teamSize: '1',
    teamName: '',
  })
  const [touched, setTouched] = useState({}),
    [attempted, setAttempted] = useState(false)
  const [pass, setPass] = useState(null),
    [saved, setSaved] = useState(false),
    [past, setPast] = useState(getSavedPasses)
  const submitting = useRef(false),
    form = useRef(null)
  const selected = events.filter((e) => values.events.includes(e.id)),
    limits = teamLimits(selected),
    errors = validate(values, selected, limits)
  const preview = selected.length
    ? selected.some((e) => e.status === 'Sold Out')
    : events.every((e) => e.status === 'Sold Out')
  const error = (key) => (touched[key] || attempted) && errors[key]
  const update = (key, value) => setValues((current) => ({ ...current, [key]: value }))
  const markTouched = (key) => setTouched((current) => ({ ...current, [key]: true }))
  useEffect(() => {
    function sync(e) {
      if (!e.key || e.key.startsWith(prefix)) setPast(getSavedPasses())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function submit(e) {
    e.preventDefault()
    setAttempted(true)
    if (Object.keys(errors).length) {
      const first = Object.keys(errors)[0]
      form.current.querySelector(`#reg-${first}`)?.focus()
      return
    }
    if (submitting.current) return
    submitting.current = true
    const serial = [...crypto.getRandomValues(new Uint8Array(8))]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
    const record = {
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      college: values.college.trim(),
      teamName: values.teamName.trim(),
      teamSize: Number(values.teamSize),
      id: `RF26-${serial}`,
      createdAt: new Date().toISOString(),
      preview,
    }
    try {
      localStorage.setItem(prefix + record.id, JSON.stringify(record))
      setSaved(true)
      setPast(getSavedPasses())
    } catch {
      setSaved(false)
    }
    setPass(record)
  }
  function input({ key, label, ...props }) {
    return (
      <div className="form-field" key={key}>
        <label htmlFor={`reg-${key}`}>{label}</label>
        <input
          {...props}
          id={`reg-${key}`}
          name={key}
          required={key !== 'teamName' || Number(values.teamSize) > 1}
          value={values[key]}
          aria-invalid={Boolean(error(key))}
          aria-describedby={error(key) ? `err-${key}` : undefined}
          onBlur={() => markTouched(key)}
          onChange={(e) => update(key, e.target.value)}
        />
        {error(key) && (
          <small id={`err-${key}`} className="field-error">
            {errors[key]}
          </small>
        )}
      </div>
    )
  }
  if (pass)
    return (
      <Pass
        pass={pass}
        saved={saved}
        onAnother={() => {
          setPass(null)
          submitting.current = false
          setAttempted(false)
          setTouched({})
          requestAnimationFrame(() => form.current?.querySelector('#reg-fullName')?.focus())
        }}
      />
    )
  return (
    <>
      <DialogHeading label="Participant desk / RVITM Bengaluru">Register now</DialogHeading>
      <p className="form-intro">
        {preview
          ? 'Official bookings are sold out. Create a preview pass on this device to try registration.'
          : 'Enter your details to create a registration pass on this device.'}
      </p>
      {past.length > 0 && (
        <details className="saved-passes">
          <summary>Saved passes ({past.length})</summary>
          {past.map((record) => (
            <button
              className="result-row"
              key={record.id}
              onClick={() => {
                setSaved(true)
                setPass(record)
              }}
            >
              <Ticket size={16} />
              <span>
                {record.fullName}
                <small>{record.id}</small>
              </span>
              <ArrowRight size={15} />
            </button>
          ))}
        </details>
      )}
      <form ref={form} noValidate onSubmit={submit} className="registration-form">
        <div className="field-grid">{fields.map(input)}</div>
        <div className="form-field">
          <span className="field-label" id="events-label">
            Event(s)
          </span>
          <details className="event-picker">
            <summary
              id="reg-events"
              aria-labelledby="events-label selected-label"
              aria-invalid={Boolean(error('events'))}
              aria-describedby={error('events') ? 'err-events' : undefined}
            >
              <span id="selected-label">
                {selected.length ? selected.map((e) => e.name).join(', ') : 'Choose one or more events'}
              </span>
              <ChevronDown size={16} />
            </summary>
            <fieldset>
              <legend className="sr-only">Select events</legend>
              {events.map((event) => (
                <label key={event.id}>
                  <input
                    type="checkbox"
                    checked={values.events.includes(event.id)}
                    onChange={(e) => {
                      update(
                        'events',
                        e.target.checked
                          ? [...values.events, event.id]
                          : values.events.filter((id) => id !== event.id)
                      )
                      markTouched('events')
                    }}
                  />
                  <span>{event.name}</span>
                  <small>{teamLabel(event)}</small>
                </label>
              ))}
            </fieldset>
          </details>
          {error('events') && (
            <small className="field-error" id="err-events">
              {errors.events}
            </small>
          )}
        </div>
        <div className="field-grid">
          {input({ key: 'teamSize', label: 'Team size', type: 'number', ...limits, inputMode: 'numeric' })}
          {input({
            key: 'teamName',
            label: Number(values.teamSize) > 1 ? 'Team name' : 'Team name (optional for solo)',
            maxLength: 100,
          })}
        </div>
        <p className="fine-note">Fees are listed for information. No payment is collected here.</p>
        <button className="primary-button full" type="submit">
          {preview ? 'Confirm preview registration' : 'Confirm registration'} <Check size={18} />
        </button>
      </form>
    </>
  )
}
