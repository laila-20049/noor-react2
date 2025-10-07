import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const packs = [
  { id: 1, nom: "Classique Élégant", prix: 79.99, image: "https://via.placeholder.com/300x200?text=Classique+El%C3%A9gant" },
  { id: 2, nom: "Deluxe Prestige", prix: 119.99, image: "https://via.placeholder.com/300x200?text=Deluxe+Prestige" },
  { id: 3, nom: "Voyage Chic", prix: 39.99, image: "https://via.placeholder.com/300x200?text=Voyage+Chic" },
  { id: 4, nom: "Sport Dynamique", prix: 59.99, image: "https://via.placeholder.com/300x200?text=Sport+Dynamique" },
  { id: 5, nom: "Luxe Suprême", prix: 149.99, image: "https://via.placeholder.com/300x200?text=Luxe+Supr%C3%AAme" },
  { id: 6, nom: "Voyage+ Élégance", prix: 49.99, image: "https://via.placeholder.com/300x200?text=Voyage%2B+El%C3%A9gance" },
];

export default function Packs() {
  const [, dispatch] = useCart();
  const [addedItems, setAddedItems] = useState({}); // pour gérer le feedback par pack

  const addToCart = (pack) => {
    dispatch({ type: "add", item: pack, qty: 1 });
    setAddedItems((prev) => ({ ...prev, [pack.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [pack.id]: false }));
    }, 1500); // feedback visible 1.5s
  };

  return (
    <div className="container" style={{ paddingTop: "120px", paddingBottom: "100px" }}>
      <h2 className="mb-4 text-center">
        <i className="bi bi-gift-fill me-2"></i> Nos Collections
      </h2>

      <div className="row g-4">
        {packs.map((pack) => (
          <div key={pack.id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img src={pack.image} className="card-img-top" alt={pack.nom} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{pack.nom}</h5>
                <p className="fw-bold text-primary">{pack.prix} €</p>
                <button
                  className={`btn mt-auto ${addedItems[pack.id] ? "btn-secondary" : "btn-success"}`}
                  onClick={() => addToCart(pack)}
                >
                  <i className="bi bi-cart-plus me-2"></i>
                  {addedItems[pack.id] ? "Ajouté !" : "Ajouter au panier"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
