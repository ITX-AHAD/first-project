const categories = [
  { title: 'Mobiles', description: 'Latest smartphones and accessories', color: '#0f172a' },
  { title: 'Laptops', description: 'Performance laptops for work & play', color: '#111827' },
  { title: 'TVs', description: 'Smart TVs with cinematic display', color: '#0b3d91' },
  { title: 'Appliances', description: 'Home essentials with smart control', color: '#1e293b' },
]

function CategoryCards() {
  return (
    <div className="category-grid">
      {categories.map((item) => (
        <article key={item.title} className="category-card" style={{ borderColor: item.color }}>
          <h4>{item.title}</h4>
          <p>{item.description}</p>
          <span style={{ background: item.color, opacity: 0.12 }} />
        </article>
      ))}
    </div>
  )
}

export default CategoryCards
