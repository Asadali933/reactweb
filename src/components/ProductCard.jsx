import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Plus, Star } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const formatPrice = (price) => `$${Number(price).toFixed(2)}`

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addToCart(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
        <div className="product-image-wrap"><img src={product.thumbnail || product.images?.[0]} alt={product.title} loading="lazy" /></div>
        {product.discountPercentage > 0 && <span className="discount-tag">-{Math.round(product.discountPercentage)}%</span>}
      </Link>
      <div className="product-card-content">
        <div className="product-meta"><span className="category-label">{product.category?.replaceAll('-', ' ')}</span><span className="rating"><Star size={14} fill="currentColor" /> {Number(product.rating).toFixed(1)}</span></div>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-card-bottom"><span className="product-price">{formatPrice(product.price)}</span><button className={`add-icon-button${added ? ' is-added' : ''}`} onClick={handleAdd} aria-label={`Add ${product.title} to cart`} title="Add to cart">{added ? <Check size={17} /> : <Plus size={17} />}</button></div>
        <Link to={`/product/${product.id}`} className="details-link">View details <ArrowUpRight size={14} /></Link>
      </div>
    </article>
  )
}
