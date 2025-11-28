/* eslint-disable react-refresh/only-export-components */
import { useContext, useEffect, useReducer, createContext } from 'react';
import CartReducer from '../reducers/CartReducer';
const CartContext = createContext();
const initialState = {
  cart: (() => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  })(),
};

export default function CartProvider({ children }) {
  const [state, dispatch] = useReducer(CartReducer, initialState);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
