import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="page-container content-page">
      <section className="content-hero">
        <span className="eyebrow">About SECE Market</span>
        <h1>A clear, simple home for product listings.</h1>
        <p className="content-lead">
          SECE Market brings buyers and sellers together around a straightforward product
          catalog. Create an account, browse available listings, or manage products you own.
        </p>
        <div className="home-hero-actions">
          <Link className="button" to="/register">Get started <span aria-hidden="true">→</span></Link>
          <Link className="button-secondary" to="/pricing">See how it works</Link>
        </div>
      </section>

      <section className="content-grid" aria-label="Marketplace roles">
        <article className="content-card">
          <span className="content-card-icon" aria-hidden="true">⌕</span>
          <h2>For buyers</h2>
          <p>Sign in to browse the catalog and see product names, images, and prices.</p>
          <ul>
            <li>One account for catalog access</li>
            <li>Product listings in a clean, simple view</li>
          </ul>
        </article>
        <article className="content-card">
          <span className="content-card-icon" aria-hidden="true">↗</span>
          <h2>For sellers</h2>
          <p>Create a seller account to add products and manage the listings you own.</p>
          <ul>
            <li>Set a product title, price, and image</li>
            <li>Seller access is tied to your account</li>
          </ul>
        </article>
      </section>
    </div>
  )
}

export default About
