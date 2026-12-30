import { useState } from 'react'
import { sendMessage } from '../services/api.js'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState({ type: '', text: '' })
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    if (Object.values(form).some(v => !v.trim())) return setStatus({ type: 'error', text: 'Fill in all fields.' })
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setStatus({ type: 'error', text: 'Enter a valid email.' })
    setStatus({ type: 'loading', text: '' })
    try {
      const data = await sendMessage(form)
      setForm(empty)
      setStatus({ type: 'ok', text: data.message })
    } catch (err) {
      setStatus({ type: 'error', text: err.message })
    }
  }

  return (
    <section id="contact" className="wrap">
      <h2>Contact</h2>
      <form className="card" onSubmit={submit} noValidate>
        {Object.keys(empty).map(key => {
          const Field = key === 'message' ? 'textarea' : 'input'
          return (
            <label key={key}>{key[0].toUpperCase() + key.slice(1)}
              <Field name={key} value={form[key]} onChange={change} type={key === 'email' ? 'email' : undefined} rows={key === 'message' ? 5 : undefined} />
            </label>
          )
        })}
        <button className="btn" disabled={status.type === 'loading'}>{status.type === 'loading' ? 'Sending...' : 'Send message'}</button>
        <p role="status" className={status.type}>{status.text}</p>
      </form>
    </section>
  )
}
