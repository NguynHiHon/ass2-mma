import React, { createContext, useMemo, useReducer } from 'react';

export const CartContext = createContext(null);

const initialState = {
  // items keyed by id: { [id]: { id, title, price, thumbnail, qty } }
  items: {},
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const p = action.product;
      const existing = state.items[p.id];
      const qty = Math.max(1, action.qty || 1);
      const next = {
        ...state.items,
        [p.id]: existing
          ? { ...existing, qty: existing.qty + qty }
          : {
              id: p.id,
              title: p.title,
              price: p.price,
              thumbnail: p.thumbnail || p.images?.[0] || '',
              qty,
            },
      };
      return { ...state, items: next };
    }
    case 'REMOVE': {
      const next = { ...state.items };
      delete next[action.id];
      return { ...state, items: next };
    }
    case 'INCREMENT': {
      const it = state.items[action.id];
      if (!it) return state;
      return { ...state, items: { ...state.items, [action.id]: { ...it, qty: it.qty + 1 } } };
    }
    case 'DECREMENT': {
      const it = state.items[action.id];
      if (!it) return state;
      const qty = it.qty - 1;
      if (qty <= 0) {
        const next = { ...state.items };
        delete next[action.id];
        return { ...state, items: next };
      }
      return { ...state, items: { ...state.items, [action.id]: { ...it, qty } } };
    }
    case 'UPDATE_QTY': {
      const it = state.items[action.id];
      if (!it) return state;
      const qty = Math.max(1, action.qty || 1);
      return { ...state, items: { ...state.items, [action.id]: { ...it, qty } } };
    }
    case 'CLEAR':
      return { ...state, items: {} };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const value = useMemo(() => {
    const itemsArray = Object.values(state.items);
    const totalCount = itemsArray.reduce((s, it) => s + it.qty, 0);
    const totalPrice = itemsArray.reduce((s, it) => s + it.qty * it.price, 0);
    return { state, dispatch, itemsArray, totalCount, totalPrice };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
