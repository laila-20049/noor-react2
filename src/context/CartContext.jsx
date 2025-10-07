import React, { createContext, useReducer, useContext } from "react";

// Context pour le state et le dispatch
const CartStateContext = createContext();
const CartDispatchContext = createContext();

// État initial du panier
const initialState = {
  items: [], // { id, nom, prix, qty }
};

// Reducer pour gérer les actions du panier
function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      // Vérifie si le produit existe déjà
      const exists = state.items.find((i) => i.id === action.item.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, qty: i.qty + action.qty } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: action.qty }] };

    case "remove":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };

    case "clear":
      return { ...state, items: [] };

    default:
      return state;
  }
}

// Provider qui englobe l'application
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

// Hook personnalisé pour utiliser le contexte facilement
export function useCart() {
  return [useContext(CartStateContext), useContext(CartDispatchContext)];
}
