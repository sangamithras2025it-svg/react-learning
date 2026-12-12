import { useState } from 'react'

function Card({ product }) {
  const [imageFailed, setImageFailed] = useState(false)
  const price = Number(product.price)
  const formattedPrice = Number.isFinite(price)
    ? new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(price)
    : '—'

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.image && !imageFailed ? (
          <img
            className="product-image"
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="product-image-fallback" aria-hidden="true">◈</span>
        )}
      </div>
      <div className="product-card-body">
        <h2 className="product-card-title">{product.title}</h2>
        <p className="product-card-price">
          <span>Listed price</span>
          <strong>{formattedPrice}</strong>
        </p>
      </div>
    </article>
  )
}

export default Card
