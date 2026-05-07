import { Link } from 'react-router-dom'

function ProductCard({ product, onAddToCart }) {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <span key={index} className={index < Math.round(product.rating) ? 'star filled' : 'star'}>
      ★
    </span>
  ))

  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">${product.price}</p>
        <div className="rating-row">{stars} <span>{product.rating.toFixed(1)}</span></div>
        <div className="product-actions">
          <Link to={`/products/${product.id}`} className="button secondary">
            Details
          </Link>
          <button
            type="button"
            className="button primary"
            onClick={onAddToCart}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
