import { Link, Route, Routes } from 'react-router-dom'
import Product from './Product'
import Home from './Home'
import Signup from './Signup'
import Pricing from './Pricing'
import Support from './Support'
import About from './About'
import Footer from './Footer'
import Head from './Head'
import './App.css'

function NotFound() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <p>That page isn’t part of this marketplace.</p>
      <Link className="button" to="/">Back to home</Link>
    </section>
  )
}

function App() {
  return (
    <div className="site-shell">
      <Head />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/support" element={<Support />} />
          <Route path="/product" element={<Product />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
