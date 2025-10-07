import React from "react";
import { useCart } from "../context/CartContext";

export default function Panier() {
  const [state, dispatch] = useCart();

  const total = state.items.reduce((s, i) => s + i.prix * i.qty, 0);

  const handleOrder = async () => {
    if (state.items.length === 0) return; // rien à envoyer

    const data = { items: state.items, total };

    try {
      // <-- Lien de ton Google Apps Script
      await fetch("https://script.google.com/macros/s/AKfycbyv3t0-hwFpmDjv7Khv6F8g9CzJmR8cK2i3kE4w/exec", {
        method: "POST",
        body: JSON.stringify(data),
      });
      dispatch({ type: "clear" }); // vider le panier après envoi
    } catch (error) {
      console.error("Erreur lors de l'envoi de la commande :", error);
    }
  };

  return (
    <div className="container" style={{ paddingTop: "120px", paddingBottom: "100px" }}>
      <h2 className="mb-4 text-center">
        <i className="bi bi-cart-fill me-2"></i> Votre Panier
      </h2>

      {state.items.length === 0 ? (
        <p className="text-center">Votre panier est vide.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {state.items.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{item.nom}</strong> x {item.qty}
                  <div className="small">{item.prix} € chacun</div>
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch({ type: "remove", id: item.id })}
                >
                  <i className="bi bi-trash-fill me-1"></i> Supprimer
                </button>
              </li>
            ))}
          </ul>

          <h5 className="mb-3 text-end">Total : {total.toFixed(2)} €</h5>

          <div className="d-flex justify-content-end gap-2 flex-wrap">
            <button
              className="btn btn-outline-secondary"
              onClick={() => dispatch({ type: "clear" })}
            >
              <i className="bi bi-x-circle me-1"></i> Vider le panier
            </button>
            <button
              className="btn btn-primary"
              onClick={handleOrder}
            >
              <i className="bi bi-check-circle me-1"></i> Commander
            </button>
          </div>
        </>
      )}
    </div>
  );
}
