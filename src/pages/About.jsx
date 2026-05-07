function About() {
  return (
    <section className="about-page">
      <div className="page-header">
        <p className="eyebrow">About us</p>
        <h1>Building a trusted electronics store for modern homes</h1>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          <h2>Our story</h2>
          <p>GadgetZone was founded to deliver premium electronics and appliances with confidence, convenience, and modern service. We combine expert product curation with worry-free shopping and fast delivery across the city.</p>
          <div className="stats-grid">
            <div><strong>12+</strong><span>Years in Business</span></div>
            <div><strong>4.8k</strong><span>Happy Customers</span></div>
            <div><strong>150+</strong><span>Products</span></div>
          </div>
        </div>
        <div className="team-cards">
          <article>
            <h3>Amira</h3>
            <p>Founder & product lead focused on delivering premium home tech.</p>
          </article>
          <article>
            <h3>Devin</h3>
            <p>Operations manager who keeps orders, delivery, and support running smoothly.</p>
          </article>
          <article>
            <h3>Riya</h3>
            <p>Customer success specialist helping shoppers find the right electronics.</p>
          </article>
        </div>
      </div>
      <section className="why-choose">
        <div className="section-heading">
          <p className="eyebrow">Why choose us</p>
          <h2>Reliable service, modern products, and transparent support</h2>
        </div>
        <div className="why-grid">
          <article>
            <h4>Trusted selection</h4>
            <p>Products chosen for performance, durability, and brand reputation.</p>
          </article>
          <article>
            <h4>Fast support</h4>
            <p>Friendly help available for product questions and order tracking.</p>
          </article>
          <article>
            <h4>Secure checkout</h4>
            <p>Safe payment options and clear shipping information on every order.</p>
          </article>
        </div>
      </section>
    </section>
  )
}

export default About
