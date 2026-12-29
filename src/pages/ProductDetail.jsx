import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Minus, Plus, Star } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import Loader from '../components/Loader.jsx'
import { mockProducts } from '../data/mockProducts.js'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function fetchProduct() {
      setLoading(true)
      setError('')
      try {
        // Request the selected product by its route id and cancel stale requests on navigation.
        const response = await fetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`, { signal: controller.signal })
        if (!response.ok) throw new Error('We could not find this product.')
        const data = await response.json()
        if (!data?.id) throw new Error('The product response was not valid.')
        setProduct(data)
        setSelectedImage(data.images?.[0] || data.thumbnail || '')
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          const fallbackProduct = mockProducts.find((item) => String(item.id) === String(id))
          if (fallbackProduct) {
            setProduct(fallbackProduct)
            setSelectedImage(fallbackProduct.images?.[0] || fallbackProduct.thumbnail || '')
          } else {
            setError('We could not find this product. Please return to the collection and try another.')
          }
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    fetchProduct()
    return () => controller.abort()
  }, [id])

  if (loading) return <main className="detail-page page-shell"><Loader label="Loading product details…" /></main>
  if (error || !product) return <main className="detail-page page-shell"><div className="error-state"><div className="error-icon">!</div><h3>Product unavailable</h3><p>{error || 'This product could not be found.'}</p><Link className="button button-dark" to="/">Back to Products</Link></div></main>

  function handleAdd() {
    addToCart(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <main className="detail-page page-shell">
      <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to Products</Link>
      <div className="detail-layout">
        <div className="detail-gallery"><div className="detail-main-image"><img src={selectedImage} alt={product.title} /></div><div className="thumbnail-list" aria-label="Product images">{(product.images?.length ? product.images : [product.thumbnail]).filter(Boolean).map((image, index) => <button className={`thumbnail${selectedImage === image ? ' selected' : ''}`} key={`${image}-${index}`} onClick={() => setSelectedImage(image)} aria-label={`Show product image ${index + 1}`}><img src={image} alt="" /></button>)}</div></div>
        <div className="detail-info"><span className="eyebrow">{product.category?.replaceAll('-', ' ')}</span><h1>{product.title}</h1><div className="detail-rating"><span><Star size={16} fill="currentColor" /> {Number(product.rating).toFixed(1)}</span><span className="rating-divider" /> <span>{product.stock} in stock</span></div><p className="detail-description">{product.description}</p><div className="detail-price-row"><span className="detail-price">${Number(product.price).toFixed(2)}</span>{product.discountPercentage > 0 && <span className="discount-copy">{Math.round(product.discountPercentage)}% off</span>}</div><div className="detail-rule" /><dl className="detail-facts"><div><dt>Brand</dt><dd>{product.brand || 'Forma selection'}</dd></div><div><dt>Category</dt><dd>{product.category?.replaceAll('-', ' ')}</dd></div><div><dt>Availability</dt><dd>{product.stock > 0 ? 'In stock, ready to ship' : 'Currently unavailable'}</dd></div></dl><button className="button button-dark detail-add" onClick={handleAdd} disabled={product.stock <= 0}>{added ? <><Check size={18} /> Added to your bag</> : <><Plus size={18} /> Add to bag</>}</button><p className="shipping-note"><Minus size={13} /> Thoughtful finds, delivered to your door.</p></div>
      </div>
    </main>
  )
}
