const reviews = [
  {
    name: 'Avery M.',
    quote: 'The smart TV range made our living room feel like a cinema. Fast delivery and excellent support.',
  },
  {
    name: 'Jordan K.',
    quote: 'Reliable appliances with modern design. The checkout experience was smooth and trustworthy.',
  },
  {
    name: 'Priya S.',
    quote: 'Great selection of laptops and gaming gear. I found the perfect setup for streaming and work.',
  },
]

function ReviewsSection() {
  return (
    <section className="reviews-section">
      <div className="section-heading">
        <p className="eyebrow">Testimonials</p>
        <h2>Buyers trust GadgetZone for quality electronics</h2>
      </div>
      <div className="review-cards">
        {reviews.map((review) => (
          <article key={review.name} className="review-card">
            <p>“{review.quote}”</p>
            <strong>{review.name}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ReviewsSection
