import { useState } from 'react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="newsletter-section">
      <div className="newsletter-copy">
        <p className="eyebrow">Stay updated</p>
        <h2>Get exclusive offers on smart gadgets and appliances</h2>
        <p>Subscribe to our newsletter for new arrivals and seasonal deals.</p>
      </div>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          placeholder="Enter your email"
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <button type="submit">Subscribe</button>
      </form>
      {submitted && <p className="form-success">Thanks! You’re on the list.</p>}
    </section>
  )
}

export default Newsletter
