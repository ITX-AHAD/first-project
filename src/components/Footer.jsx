import { NavLink } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h3>GadgetZone</h3>
          <p>Shop the latest gadgets & home appliances online with secure checkout and fast delivery.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <nav className="footer-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
        <div>
          <h4>Contact</h4>
          <p>support@gadgetzone.com</p>
          <p>+1 (800) 555-0199</p>
          <p>123 Tech Avenue, Silicon City</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 GadgetZone. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
