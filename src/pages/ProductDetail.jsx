import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products.js'

function ProductDetail({ onAddToCart }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const selected = products.find((item) => item.id === id)
    setProduct(selected ?? null)
  }, [id])

  const handleQuantity = (action) => {
    setQuantity((value) => {
      const next = action === 'dec' ? value - 1 : value + 1
      return Math.max(1, Math.min(10, next))
    })
  }

  if (!product) {
    return (
      <section className="product-detail-page">
        <p>Product not found.</p>
        <Link to="/products" className="button secondary">Back to Products</Link>
      </section>
    )
  }

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3)

  return (
    <section className="product-detail-page">
      <div className="detail-header">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category} • {product.brand}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-actions">
            <div className="quantity-selector">
              <button type="button" onClick={() => handleQuantity('dec')} disabled={quantity === 1}>-</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => handleQuantity('inc')} disabled={quantity === 10}>+</button>
            </div>
            <button
              type="button"
              className="button primary"
              onClick={() => {
                for (let i = 0; i < quantity; i++) onAddToCart()
              }}
              disabled={!product.inStock}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>

      <div className="detail-specs">
        <div>
          <h2>Product Details</h2>
          <table>
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key}>
                  <td>{key.replace(/([A-Z])/g, ' $1')}</td>
                  <td>{value}</td>
                </tr>
              ))}
              <tr>
                <td>Availability</td>
                <td>{product.inStock ? 'In stock' : 'Out of stock'}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="map-placeholder">
          <p>Google Maps placeholder</p>
        </div>
      </div>

      <section className="related-products">
        <div className="section-heading">
          <p className="eyebrow">Related Products</p>
          <h2>You may also like</h2>
        </div>
        <div className="related-grid">
          {related.map((item) => (
            <article key={item.id} className="related-card">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <Link to={`/products/${item.id}`} className="button secondary">View</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

export default ProductDetail
