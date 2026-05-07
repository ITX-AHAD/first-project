import { useState, useEffect } from 'react'
import { products as allProducts } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

function Products({ onAddToCart }) {
  const [items, setItems] = useState([])
  const [category, setCategory] = useState('All')
  const [priceRange, setPriceRange] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    setItems(allProducts)
  }, [])

  const filtered = items.filter((item) => {
    const categoryMatch = category === 'All' || item.category === category
    const searchMatch = item.name.toLowerCase().includes(search.toLowerCase())
    const priceMatch =
      priceRange === 'all' ||
      (priceRange === 'under-800' && item.price < 800) ||
      (priceRange === '800-1200' && item.price >= 800 && item.price <= 1200) ||
      (priceRange === 'above-1200' && item.price > 1200)
    return categoryMatch && searchMatch && priceMatch
  })

  return (
    <section className="products-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Product catalog</p>
          <h1>Shop electronics, TVs, laptops, mobiles & appliances</h1>
        </div>
      </div>

      <div className="products-layout">
        <aside className="filter-panel">
          <h2>Filter</h2>
          <div className="filter-group">
            <label>Category</label>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>All</option>
              <option>Mobile</option>
              <option>Laptop</option>
              <option>TV</option>
              <option>Appliance</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Price range</label>
            <select value={priceRange} onChange={(event) => setPriceRange(event.target.value)}>
              <option value="all">All Prices</option>
              <option value="under-800">Under $800</option>
              <option value="800-1200">$800 - $1200</option>
              <option value="above-1200">Above $1200</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Search</label>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
            />
          </div>
          <div className="filter-summary">
            <p>{filtered.length} products found</p>
            <button type="button" onClick={() => { setCategory('All'); setPriceRange('all'); setSearch('') }}>
              Reset filters
            </button>
          </div>
        </aside>

        <div className="products-grid">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />
            ))
          ) : (
            <div className="empty-state">
              <h3>No products match your filters.</h3>
              <p>Try a different category or price range.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Products
