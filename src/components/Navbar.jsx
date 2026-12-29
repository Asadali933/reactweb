import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Sparkles } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { itemCount } = useCart()

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Forma home">
          <span className="brand-mark"><Sparkles size={19} strokeWidth={2.2} /></span>
          <span>forma<span className="brand-period">.</span></span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Discover</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link cart-link active' : 'nav-link cart-link'} aria-label={`Shopping cart, ${itemCount} items`}>
            <ShoppingBag size={19} /> <span>Cart</span><span className="cart-badge">{itemCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
