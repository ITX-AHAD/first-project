import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (form.name && form.email && form.message) {
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    }
  }

  return (
    <section className="contact-page">
      <div className="page-header">
        <p className="eyebrow">Contact</p>
        <h1>Get in touch with our support team</h1>
      </div>
      <div className="contact-layout">
        <div className="contact-form-card">
          <h2>Send us a message</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Subject
              <input name="subject" value={form.subject} onChange={handleChange} />
            </label>
            <label>
              Message
              <textarea name="message" value={form.message} onChange={handleChange} required />
            </label>
            <button type="submit" className="button primary">Send Message</button>
          </form>
          {sent && <p className="form-success">Thanks! Your message has been sent.</p>}
        </div>
        <aside className="contact-info-card">
          <h2>Store information</h2>
          <p><strong>Address:</strong> 123 Tech Avenue, Silicon City</p>
          <p><strong>Phone:</strong> +1 (800) 555-0199</p>
          <p><strong>Email:</strong> support@gadgetzone.com</p>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
          <div className="map-placeholder contact-map">
            <p>Embedded Google Maps placeholder</p>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Contact
