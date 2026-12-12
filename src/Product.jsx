import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from './Card'
import { ApiError, apiRequest, getAccessToken } from './api'

function Product() {
  const [authToken, setAuthToken] = useState(() => getAccessToken())
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(() => Boolean(getAccessToken()))
  const [sessionExpired, setSessionExpired] = useState(false)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const authRequired = !authToken

  useEffect(() => {
    let active = true

    if (!authToken) return () => { active = false }

    apiRequest('/products?maxlimit=100', { token: authToken })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('The catalog response was not in the expected format.')
        }
        if (active) setProducts(data)
      })
      .catch((requestError) => {
        if (!active) return
        if (requestError instanceof ApiError && requestError.status === 401) {
          localStorage.removeItem('token')
          setAuthToken('')
          setSessionExpired(true)
          return
        }
        setError(requestError instanceof Error
          ? requestError.message
          : 'Unable to load the catalog. Please try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [authToken, retryCount])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return products
    return products.filter((product) => product.title?.toLowerCase().includes(normalizedQuery))
  }, [products, query])

  return (
    <div className="page-container catalog-page">
      <div className="catalog-heading">
        <div>
          <span className="eyebrow">The catalog</span>
          <h1>Find your next favorite.</h1>
          <p>Browse products listed by sellers in the SECE Market community.</p>
        </div>
        {!loading && !authRequired && !error && products.length > 0 && (
          <label className="catalog-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search product names"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search product names"
            />
          </label>
        )}
      </div>

      {loading && (
        <div className="catalog-state" role="status" aria-live="polite">
          <span className="loading-dot" aria-hidden="true" />
          <p>Loading the catalog…</p>
        </div>
      )}

      {authRequired && !loading && (
        <div className="catalog-state">
          <h2>{sessionExpired ? 'Please sign in again' : 'Your catalog is waiting'}</h2>
          <p>
            {sessionExpired
              ? 'Your session has expired. Sign in again to continue browsing.'
              : 'Sign in to browse product listings. Create a buyer or seller account if you’re new.'}
          </p>
          <div className="catalog-state-actions">
            <Link className="button" to="/support">Sign in</Link>
            {!sessionExpired && <Link className="button-secondary" to="/register">Create account</Link>}
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="catalog-state" role="alert">
          <h2>We couldn’t load the catalog</h2>
          <p>{error}</p>
          <button className="button" type="button" onClick={() => {
            setError('')
            setLoading(true)
            setRetryCount((count) => count + 1)
          }}>Try again</button>
        </div>
      )}

      {!loading && !authRequired && !error && products.length === 0 && (
        <div className="catalog-state">
          <h2>No listings yet</h2>
          <p>There aren’t any products in the catalog right now. Check back later.</p>
        </div>
      )}

      {!loading && !authRequired && !error && products.length > 0 && (
        <>
          <p className="catalog-meta">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            {query.trim() ? ' found' : ' in the catalog'} · Prices are shown as listed by sellers.
          </p>
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => <Card key={product._id} product={product} />)}
            </div>
          ) : (
            <div className="catalog-state">
              <h2>No matching products</h2>
              <p>Try a different search term.</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Product
