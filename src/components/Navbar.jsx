import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-container">
        <NavLink to="/" className="brand">
          <span>Gadget</span>Zone
        </NavLink>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-button"
            onClick={() => setSearchOpen((visible) => !visible)}
            aria-label="Toggle search"
          >
            🔍
          </button>
          <div className="cart-badge" aria-label={`Cart with ${cartCount} items`}>
            🛒
            <span>{cartCount}</span>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="search-panel">
          <input type="search" placeholder="Search gadgets, TVs, laptops..." />
          <button type="button">Search</button>
        </div>
      )}
    </header>
  )
}

export default Navbar
