import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="page-container home-page">
      <section className="home-hero">
        <div>
          <span className="eyebrow">A marketplace made simple</span>
          <h1>Find good things. <span>Meet good sellers.</span></h1>
          <p className="home-hero-copy">
            Explore a thoughtfully simple product catalog, or create a seller account
            and bring your own listings to the marketplace.
          </p>
          <div className="home-hero-actions">
            <Link className="button" to="/product">Explore the catalog <span aria-hidden="true">→</span></Link>
            <Link className="button-secondary" to="/register">Join as a seller</Link>
          </div>
          <p className="home-hero-note">Sign in is required to browse listings.</p>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-halo" />
          <div className="hero-art-orbit hero-art-orbit-one">✳</div>
          <div className="hero-art-orbit hero-art-orbit-two">✦</div>
          <div className="hero-art-card">
            <div className="hero-art-topline">
              <span className="hero-art-label">SECE MARKET</span>
              <span className="hero-art-label">DISCOVER</span>
            </div>
            <span className="hero-art-shape" />
            <div className="hero-art-bottomline">
              <span>Thoughtful finds</span>
              <span>↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-proof" aria-label="Marketplace features">
        <div className="proof-item">
          <span className="proof-icon" aria-hidden="true">⌕</span>
          <div><strong>One clear catalog</strong><p>Browse product listings in one place.</p></div>
        </div>
        <div className="proof-item">
          <span className="proof-icon" aria-hidden="true">↗</span>
          <div><strong>Made for sellers</strong><p>Create and manage your own products.</p></div>
        </div>
        <div className="proof-item">
          <span className="proof-icon" aria-hidden="true">◈</span>
          <div><strong>Account protected</strong><p>Sign in securely before accessing listings.</p></div>
        </div>
      </section>

      <section aria-labelledby="how-it-works-title">
        <div className="section-heading">
          <span className="eyebrow">Simple by design</span>
          <h2 id="how-it-works-title">A smoother way to connect</h2>
          <p>Whether you’re looking around or ready to list, your next step is easy.</p>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01 / BUYER</span>
            <h3>Create your account</h3>
            <p>Choose a buyer account and sign in to browse the product catalog.</p>
          </article>
          <article className="step-card">
            <span className="step-number">02 / DISCOVER</span>
            <h3>Explore listings</h3>
            <p>View product names, images and prices shared by sellers.</p>
          </article>
          <article className="step-card">
            <span className="step-number">03 / SELLER</span>
            <h3>Share your products</h3>
            <p>Seller accounts can manage their own product listings.</p>
          </article>
        </div>
      </section>

      <section className="cta-panel">
        <div>
          <h2>Start with a simple account.</h2>
          <p>Choose buyer or seller when you register.</p>
        </div>
        <Link className="button" to="/register">Create your account <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  )
}

export default Home
