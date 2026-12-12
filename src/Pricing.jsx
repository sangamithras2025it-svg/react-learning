import { Link } from 'react-router-dom'

function Pricing() {
  return (
    <div className="page-container content-page">
      <section className="content-hero">
        <span className="eyebrow">How it works</span>
        <h1>Everything starts with the right account.</h1>
        <p className="content-lead">
          The marketplace keeps browsing and product management straightforward.
          Choose a role at sign up, then access the tools available to that role.
        </p>
      </section>

      <section className="content-grid" aria-label="Marketplace access">
        <article className="content-card">
          <span className="content-card-icon" aria-hidden="true">01</span>
          <h2>Browse as a buyer</h2>
          <p>Register as a buyer, sign in, and open the catalog to view current product listings.</p>
          <ul>
            <li>Secure account sign-in</li>
            <li>Catalog access for signed-in users</li>
          </ul>
        </article>
        <article className="content-card">
          <span className="content-card-icon" aria-hidden="true">02</span>
          <h2>List as a seller</h2>
          <p>Seller accounts can create product listings and update or remove their own products.</p>
          <ul>
            <li>Product title, price, and image</li>
            <li>Listings remain associated with the seller account</li>
          </ul>
        </article>
      </section>

      <section className="cta-panel">
        <div>
          <h2>Choose how you want to get started.</h2>
          <p>Buyer and seller accounts are available during registration.</p>
        </div>
        <Link className="button" to="/register">Create account <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  )
}

export default Pricing
