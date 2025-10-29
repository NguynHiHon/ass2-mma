import { useContext, useMemo } from 'react';
import { CartContext } from '../context/CartContext';

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');

  const { state, dispatch, itemsArray, totalCount, totalPrice } = ctx;

  const api = useMemo(
    () => ({
      items: itemsArray,
      totalCount,
      totalPrice,
      addToCart: (product, qty = 1) => dispatch({ type: 'ADD', product, qty }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE', id }),
      increment: (id) => dispatch({ type: 'INCREMENT', id }),
      decrement: (id) => dispatch({ type: 'DECREMENT', id }),
      updateQuantity: (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty }),
      clear: () => dispatch({ type: 'CLEAR' }),
      _state: state,
    }),
    [dispatch, itemsArray, totalCount, totalPrice, state]
  );

  return api;
}

export default useCart;
