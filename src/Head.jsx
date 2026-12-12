import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Head() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-brand" to="/" onClick={closeMenu} aria-label="SECE Market home">
          <span className="site-brand-mark" aria-hidden="true">s</span>
          <span>SECE Market</span>
        </Link>

        <nav
          id="main-navigation"
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/product" onClick={closeMenu}>Browse</NavLink>
          <NavLink to="/pricing" onClick={closeMenu}>How it works</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        </nav>

        <div className="site-header-actions">
          <Link className="header-signin" to="/support">Sign in</Link>
          <Link className="button" to="/register">Create account</Link>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}

export default Head
