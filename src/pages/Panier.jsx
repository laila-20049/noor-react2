import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Panier() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const [isOrdering, setIsOrdering] = useState(false);

  const total = items.reduce((sum, i) => sum + (i.prix || i.price) * (i.qty || 1), 0);
  const itemCount = items.reduce((count, i) => count + (i.qty || 1), 0);

  const handleOrder = () => {
    if (items.length === 0) return;

    const itemsText = items
      .map(i => `${i.nom} x${i.qty || 1} = ${(i.prix || i.price) * (i.qty || 1)}€`)
      .join("\n");

    const message = `Bonjour, voici ma commande :\n${itemsText}\nTotal : ${total.toFixed(2)}€`;
    const phone = "212684702149"; // Remplacez par votre numéro WhatsApp
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Votre{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Panier
            </span>
          </h1>
          <p className="text-lg text-gray-300">
            Consultez et gérez vos articles sélectionnés
          </p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Votre panier est vide</h3>
              <p className="text-gray-400 mb-8">
                Explorez nos collections et découvrez des packs cadeaux exceptionnels.
              </p>
              <Link 
                to="/packs"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-lg shadow-lg hover:shadow-amber-500/25 transition-all duration-300 transform hover:scale-105"
              >
                Découvrir les packs
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Liste des articles */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id} 
                  className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 transform transition-all duration-300 hover:border-amber-400/50 hover:scale-105"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.nom}
                          className="w-20 h-20 rounded-lg object-cover border border-gray-600"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xl font-semibold text-white group-hover:text-amber-400 transition-colors duration-300">
                          {item.nom}
                        </h4>
                        <p className="text-amber-400 font-bold text-lg mt-1">
                          {((item.prix || item.price) * (item.qty || 1)).toFixed(2)} €
                        </p>
                        <p className="text-gray-400 text-sm">
                          {item.prix || item.price} € × {item.qty || 1}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2 bg-gray-700/50 rounded-lg p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, (item.qty || 1) - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-600 hover:bg-gray-500 rounded-md transition-colors duration-200"
                          disabled={(item.qty || 1) <= 1}
                        >
                          <span className="text-white text-lg">-</span>
                        </button>
                        <span className="w-8 text-center font-semibold text-white text-lg">
                          {item.qty || 1}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, (item.qty || 1) + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-600 hover:bg-gray-500 rounded-md transition-colors duration-200"
                        >
                          <span className="text-white text-lg">+</span>
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-200 border border-red-500/20 hover:border-red-500/40"
                        title="Supprimer l'article"
                      >
                        ❌
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Récapitulatif */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sticky top-32">
                <h3 className="text-xl font-bold text-white mb-6">
                  Récapitulatif
                </h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Articles ({itemCount})</span>
                    <span>{total.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Livraison</span>
                    <span className="text-green-400">Gratuite</span>
                  </div>
                  <div className="border-t border-gray-600 pt-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span className="text-white">Total</span>
                      <span className="text-amber-400">{total.toFixed(2)} €</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleOrder}
                    className="w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-bold rounded-lg shadow-lg hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105"
                  >
                    Finaliser la commande
                  </button>

                  <button
                    onClick={clearCart}
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-red-500 text-red-400 hover:bg-red-500 hover:text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Vider le panier
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
