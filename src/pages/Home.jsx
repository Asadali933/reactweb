import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowDown, Search, SlidersHorizontal, X } from 'lucide-react'
import Loader from '../components/Loader.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { mockProducts } from '../data/mockProducts.js'

const API = 'https://dummyjson.com/products'
const mockCategories = [...new Set(mockProducts.map((product) => product.category))].sort()

function filterMockProducts(search, selectedCategory) {
  const normalizedSearch = search.toLowerCase()
  return mockProducts.filter((product) => {
    const matchesSearch = !normalizedSearch || [product.title, product.description, product.brand, product.category]
      .some((value) => value.toLowerCase().includes(normalizedSearch))
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState(mockCategories)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const debouncedQuery = useDebounce(query.trim(), 500)

  useEffect(() => {
    fetch(`${API}/category-list`)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load categories.')
        return response.json()
      })
      .then((items) => setCategories(Array.isArray(items) ? items : mockCategories))
      .catch(() => setCategories(mockCategories))
  }, [])

  const fetchProducts = useCallback(async (signal) => {
    setLoading(true)
    setError('')
    // Prefer DummyJSON, then filter the bundled catalog if the request or response fails.
    const endpoint = debouncedQuery
      ? `${API}/search?q=${encodeURIComponent(debouncedQuery)}`
      : category
        ? `${API}/category/${encodeURIComponent(category)}`
        : API

    try {
      const response = await fetch(endpoint, signal ? { signal } : undefined)
      if (!response.ok) throw new Error('The store could not be reached. Please try again.')
      const data = await response.json()
      if (!Array.isArray(data.products)) throw new Error('The product response was not valid.')
      const apiProducts = data.products
      setProducts(category ? apiProducts.filter((product) => product.category === category) : apiProducts)
    } catch (fetchError) {
      if (fetchError.name === 'AbortError') return
      setProducts(filterMockProducts(debouncedQuery, category))
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [debouncedQuery, category])

  useEffect(() => {
    const controller = new AbortController()
    fetchProducts(controller.signal)
    return () => controller.abort()
  }, [fetchProducts])

  const visibleProducts = useMemo(() => (
    debouncedQuery && category
      ? products.filter((product) => product.category === category)
      : products
  ), [products, debouncedQuery, category])

  return (
    <main>
      <section className="hero-section page-shell">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT</span>
          <h1>Good things,<br /><span>thoughtfully found.</span></h1>
          <p>Considered pieces for living well. Explore a little, find something you love.</p>
          <a className="hero-cta" href="#catalog">Explore the collection <ArrowDown size={16} /></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-sun" /><div className="hero-shape shape-large" /><div className="hero-shape shape-small" />
          <span className="hero-note note-top">made for the<br />everyday</span><span className="hero-note note-bottom">a little more<br />considered</span>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>03</span></div>
      </section>

      <section className="catalog-section page-shell" id="catalog">
        <div className="section-heading"><div><span className="eyebrow">A CURATED COLLECTION</span><h2>Find your new favorite.</h2></div><span className="section-caption">Little things. Big difference.</span></div>
        <div className="catalog-toolbar">
          <div className="search-box"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection…" aria-label="Search products" />{query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</div>
          <label className="category-select"><SlidersHorizontal size={16} /><span className="sr-only">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((item) => <option value={item} key={item}>{item.replaceAll('-', ' ')}</option>)}</select></label>
        </div>
        {loading ? <Loader /> : error ? <div className="error-state"><div className="error-icon">!</div><h3>We hit a little snag.</h3><p>{error}</p><button className="button button-dark" onClick={fetchProducts}>Retry</button></div> : visibleProducts.length ? <><div className="results-line"><span>{debouncedQuery ? `Results for “${debouncedQuery}”` : category ? category.replaceAll('-', ' ') : 'All pieces'}</span><span>{visibleProducts.length} items</span></div><div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div></> : <div className="empty-results"><Search size={26} /><h3>No pieces found</h3><p>Try a different search or category.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('') }}>Clear filters</button></div>}
      </section>
      <section className="bottom-note page-shell"><span className="note-star">✳</span><p>Good design is in the details.</p><span>Thoughtful finds for wherever life takes you.</span></section>
    </main>
  )
}
