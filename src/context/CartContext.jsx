import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'forma-cart'

function loadCart() {
  // Restore a valid saved cart on startup; corrupted storage safely falls back to empty.
  try {
    const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(savedCart) ? savedCart : []
  } catch {
    return []
  }
}

const initialCart = loadCart()

// Keep cart transitions predictable and centralized for easy maintenance.
export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.find((item) => item.id === action.product.id)
      return existing
        ? state.map((item) => item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...state, { ...action.product, quantity: 1 }]
    }
    case 'REMOVE_FROM_CART':
      return state.filter((item) => item.id !== action.productId)
    case 'UPDATE_QUANTITY':
      return state.map((item) => item.id === action.productId
        ? { ...item, quantity: Math.max(1, item.quantity + action.change) }
        : item)
    case 'CLEAR_CART':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart)

  // Persist every cart update so items remain available after a refresh.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch (error) {
      console.warn('Could not save cart to localStorage.', error)
    }
  }, [cart])

  const value = useMemo(() => ({
    cart,
    itemCount: cart.reduce((total, item) => total + item.quantity, 0),
    subtotal: cart.reduce((total, item) => total + item.price * item.quantity, 0),
    addToCart: (product) => dispatch({ type: 'ADD_TO_CART', product }),
    removeFromCart: (productId) => dispatch({ type: 'REMOVE_FROM_CART', productId }),
    updateQuantity: (productId, change) => dispatch({ type: 'UPDATE_QUANTITY', productId, change }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  }), [cart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
