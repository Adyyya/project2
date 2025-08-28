import React, { createContext, useContext, useState } from "react";

// Create Cart Context
const CartContext = createContext({ state: { items: [] }, dispatch: () => {} });

// Custom hook to use cart context
export const useCart = () => useContext(CartContext);

// Cart Provider Component
export function CartProvider({ children }) {
  const [state, setState] = useState({ items: [] });

  const dispatch = (action) => {
    setState((prev) => {
      const items = [...prev.items];
      switch (action.type) {
        case "ADD_ITEM": {
          const p = action.payload;
          const idx = items.findIndex((it) => it.id === p.id);
          if (idx >= 0) {
            items[idx] = { ...items[idx], qty: items[idx].qty + 1 };
          } else {
            items.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
          }
          return { items };
        }
        case "INCREMENT": {
          const idx = items.findIndex((it) => it.id === action.payload.id);
          if (idx >= 0) items[idx] = { ...items[idx], qty: items[idx].qty + 1 };
          return { items };
        }
        case "DECREMENT": {
          const idx = items.findIndex((it) => it.id === action.payload.id);
          if (idx >= 0) {
            const nextQty = items[idx].qty - 1;
            if (nextQty <= 0) items.splice(idx, 1);
            else items[idx] = { ...items[idx], qty: nextQty };
          }
          return { items };
        }
        case "REMOVE": {
          const idx = items.findIndex((it) => it.id === action.payload.id);
          if (idx >= 0) items.splice(idx, 1);
          return { items };
        }
        default:
          return prev;
      }
    });
  };

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
