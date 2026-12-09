import { useRef, useState, type FormEvent } from 'react'
import { usePrefs } from '../context/Prefs'
import { SITE, whatsappUrl } from '../data/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const { t } = usePrefs()
  const c = t.contact
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const wa = whatsappUrl(c.whatsappText)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.current) return
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      )
      form.current.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="contact">
      <div className="w">
        <h2 className="contact__title">
          <span className="block thin">{c.t1}</span>
          <span className="block black out contact__italic">{c.t2}</span>
        </h2>
        <div className="contact__grid">
          <div>
            <p className="contact__lead">{c.lead}</p>
            {SITE.email && (
              <a className="contact__email" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            )}
            <div className="contact__links">
              {wa && (
                <a href={wa} target="_blank" rel="noreferrer" className="btn btn--solid">
                  {c.whatsapp}
                </a>
              )}
              <a href={SITE.github} target="_blank" rel="noreferrer" className="btn btn--ghost btn--thin">
                GitHub
              </a>
              {SITE.linkedin && (
                <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost btn--thin">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
          <form ref={form} onSubmit={onSubmit} className="form panel">
            <label>
              {c.name}
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              {c.email}
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              {c.phone}
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              {c.message}
              <textarea name="message" rows={4} required />
            </label>
            <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
              {status === 'sending' ? c.sending : c.send}
            </button>
            <p className="form__status" role="status">
              {status === 'sent' && c.sent}
              {status === 'error' && c.error}
            </p>
          </form>
        </div>
      </div>
      <footer className="w footer">
        <span>{c.copy}</span>
        <span>{c.place}</span>
      </footer>
    </section>
  )
}
