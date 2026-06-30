import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'

const EMAILJS_SERVICE_ID  = 'gmail_portfolio'
const EMAILJS_TEMPLATE_ID = 'template_nu4tao9'
const EMAILJS_PUBLIC_KEY  = 'GUrGsASJgh_Itr9u1'

function Contact() {
  const ref = useRef(null)

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          reply_to:     form.email,
          subject:      form.subject,
          message:      form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' }) // reset form
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" ref={ref}>
      <div className="container">
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <div className="title-divider" />

        <div className="contact-inner">

          <div className="contact-info">
            <h3>Let's Talk!</h3>
            <p>
              I'm currently open to new opportunities. Whether you have a job offer,
              project, or just want to connect — feel free to reach out!
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <img src="/icon-email.png" alt="email" className="contact-icon" />
                <a href="mailto:bita.zee02@gmail.com">bita.zee02@gmail.com</a>
              </div>
              <div className="contact-item">
                <img src="/icon-location.png" alt="location" className="contact-icon" />
                <span>Semarang, Central Java, Indonesia</span>
              </div>
              <div className="contact-item">
                <img src="/icon-linkedin.png" alt="linkedin" className="contact-icon" />
                <a href="https://www.linkedin.com/in/bita-azizy-hamida/" target="_blank" rel="noreferrer">
                  LinkedIn Profile
                </a>
              </div>
              <div className="contact-item">
                <img src="/icon-github.png" alt="github" className="contact-icon" />
                <a href="https://github.com/bitazyda" target="_blank" rel="noreferrer">
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Betzee"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="betzee@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Job Opportunity / Project Collaboration"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about the opportunity..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message →'}
            </button>

            {status === 'success' && (
              <p className="form-status success">✅ Message sent! I'll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="form-status error">❌ Something went wrong. Please try again.</p>
            )}
          </form>

        </div>
      </div>

      <div className="footer">
        <p>© 2026 Bita Azizy Hamida </p>
        <div className="footer-links">
          <a href="https://github.com/bitazyda" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/bita-azizy-hamida/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:bita.zee02@gmail.com">Email</a>
        </div>
      </div>
    </section>
  )
}

export default Contact

