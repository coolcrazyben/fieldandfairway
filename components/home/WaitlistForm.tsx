'use client'

import { useForm, ValidationError } from '@formspree/react'

export default function WaitlistForm() {
  const [state, handleSubmit] = useForm('xzdwneln')

  if (state.succeeded) {
    return (
      <div style={s.success}>
        <div style={s.successIcon}>✓</div>
        <p style={s.successHead}>You&rsquo;re on the list.</p>
        <p style={s.successSub}>We&rsquo;ll reach out when your founding-member spot is ready.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={s.form} noValidate>
      <div style={s.row}>
        <div style={s.field}>
          <label htmlFor="name" style={s.label}>First name</label>
          <input
            id="name"
            type="text"
            name="name"
            required
            placeholder="Jane"
            style={s.input}
          />
          <ValidationError field="name" prefix="Name" errors={state.errors} className="" />
        </div>
        <div style={s.field}>
          <label htmlFor="email" style={s.label}>Email</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            placeholder="jane@example.com"
            style={s.input}
          />
          <ValidationError field="email" prefix="Email" errors={state.errors} className="" />
        </div>
      </div>

      <ValidationError errors={state.errors} className="" />

      <button type="submit" disabled={state.submitting} style={s.btn}>
        {state.submitting ? 'Sending…' : 'Request early access'}
      </button>

      <p style={s.legal}>No spam. Unsubscribe any time.</p>
    </form>
  )
}

const s: Record<string, React.CSSProperties> = {
  form: {
    maxWidth: 520,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 12,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    textAlign: 'left',
  },
  label: {
    fontSize: 13,
    fontWeight: 700,
    color: 'rgba(255,255,255,.75)',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  input: {
    width: '100%',
    padding: '13px 16px',
    border: '1.5px solid rgba(255,255,255,.2)',
    borderRadius: 14,
    fontSize: 16,
    fontFamily: 'inherit',
    color: '#fff',
    background: 'rgba(255,255,255,.1)',
    outline: 'none',
    boxSizing: 'border-box',
  },
  btn: {
    background: '#b8863b',
    backgroundImage: 'linear-gradient(135deg, #caa05a, #b8863b)',
    color: '#fff',
    border: 'none',
    borderRadius: 999,
    padding: '15px 28px',
    fontSize: 17,
    fontWeight: 700,
    cursor: 'pointer',
    fontFamily: 'inherit',
    boxShadow: '0 8px 20px rgba(184,134,59,.35)',
    transition: 'opacity .15s, transform .12s',
    width: '100%',
  },
  legal: {
    fontSize: 13,
    color: 'rgba(255,255,255,.45)',
    margin: 0,
    textAlign: 'center',
  },
  success: {
    maxWidth: 400,
    margin: '0 auto',
    padding: '32px 24px',
    textAlign: 'center',
  },
  successIcon: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    background: 'rgba(255,255,255,.15)',
    color: '#fff',
    fontSize: 26,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
  },
  successHead: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 24,
    fontWeight: 600,
    color: '#fff',
    margin: '0 0 8px',
  },
  successSub: {
    fontSize: 16,
    color: '#cfe0d3',
    margin: 0,
    lineHeight: 1.5,
  },
}
