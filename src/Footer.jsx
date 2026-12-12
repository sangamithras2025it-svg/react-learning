import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-copy">
          © {new Date().getFullYear()} SECE Market · A simpler way to explore product listings.
        </p>
        <nav className="site-footer-links" aria-label="Footer navigation">
          <Link to="/product">Browse</Link>
          <Link to="/about">About</Link>
          <Link to="/support">Sign in</Link>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
