import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import CategoryCards from '../components/CategoryCards.jsx'
import ReviewsSection from '../components/ReviewsSection.jsx'
import Newsletter from '../components/Newsletter.jsx'

const slides = [
  {
    title: 'Smart TVs Built for Home Cinema',
    subtitle: 'Discover crisp 4K screens and immersive sound systems.',
    cta: 'Browse TVs',
    link: '/products',
  },
  {
    title: 'Gaming Laptops & Consoles',
    subtitle: 'High performance hardware for immersive gaming sessions.',
    cta: 'See Gaming Gear',
    link: '/products',
  },
  {
    title: 'Home Appliances With Smart Control',
    subtitle: 'Make your daily routine easier with connected home devices.',
    cta: 'Explore Appliances',
    link: '/products',
  },
]

function Home({ onAddToCart }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((index) => (index + 1) % slides.length)
    }, 5500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Electronics & Appliances</p>
          <h1>{slides[currentSlide].title}</h1>
          <p>{slides[currentSlide].subtitle}</p>
          <Link to={slides[currentSlide].link} className="button primary">
            {slides[currentSlide].cta}
          </Link>
        </div>
        <div className="hero-panel">
          <div className="hero-highlight">
            <p>Shop the Latest Gadgets & Home Appliances Online</p>
          </div>
          <div className="hero-gallery">
            <div className="hero-card">Smart TV</div>
            <div className="hero-card">Laptop</div>
            <div className="hero-card">Smartphone</div>
            <div className="hero-card">Appliances</div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <p className="eyebrow">Featured categories</p>
          <h2>Fast picks for your electronics needs</h2>
        </div>
        <CategoryCards />
      </section>

      <section className="featured-products">
        <div className="section-heading">
          <p className="eyebrow">Best sellers</p>
          <h2>Top-rated gadgets and appliances</h2>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      <section className="promo-banner">
        <div>
          <p className="eyebrow">Seasonal deal</p>
          <h2>Save up to 25% on select home entertainment systems.</h2>
        </div>
        <Link to="/products" className="button secondary">
          Shop deals
        </Link>
      </section>

      <ReviewsSection />
      <Newsletter />
    </div>
  )
}

export default Home
