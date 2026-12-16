import { useState } from 'react'

const empty = { name: '', email: '', subject: '', message: '' }
const fields = [
  { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe', required: true, max: 100 },
  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', required: true, max: 200 },
  { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Internship opportunity / Collaboration...', max: 200 },
]

export default function ContactForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error)
      setForm(empty)
      setStatus('sent')
    } catch (err) {
      setError(err.message && err.name === 'Error' ? err.message : 'Could not send your message. Please email me directly.')
      setStatus('idle')
    }
  }

  return (
    <div className="contact-form fade-up" style={{ transitionDelay: '0.1s' }}>
      {status === 'sent' ? (
        <div className="form-success" style={{ display: 'block' }} role="status">
          <div className="check">✅</div>
          <h4>Message sent!</h4>
          <p>Thanks for reaching out. I'll get back to you soon.</p>
        </div>
      ) : (
        <form onSubmit={submit}>
          {fields.map((f) => (
            <div className="form-group" key={f.key}>
              <label className="form-label" htmlFor={f.key}>{f.label}</label>
              <input id={f.key} name={f.key} type={f.type} className="form-input" placeholder={f.placeholder}
                required={f.required} maxLength={f.max} value={form[f.key]} onChange={update} />
            </div>
          ))}
          <div className="form-group">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea id="message" name="message" className="form-textarea" required maxLength={5000}
              placeholder="Tell me about your project or opportunity..." value={form.message} onChange={update} />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="form-submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send Message →'}
          </button>
        </form>
      )}
    </div>
  )
}
