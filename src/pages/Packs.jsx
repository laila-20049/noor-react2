import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const packs = [
  { 
    id: 1, 
    nom: "Classique Élégant", 
    prix: 120, 
    image: "pack2.png",
    description: "Pack des les lunettes de soleil aves 3 boites"
  },
  { 
    id: 2, 
    nom: "Deluxe Prestige", 
    prix: 129, 
    image: "https://via.placeholder.com/300x200?text=Deluxe+blob:https://web.whatsapp.com/9b437563-f8da-446f-bdfb-05432acb3243",
    description: "Expérience luxueuse pour occasions spéciales"
  },
  { 
    id: 3, 
    nom: "Voyage Chic", 
    prix: 149, 
    image: "https://via.placeholder.com/300x200?text=Voyage+blob:https://web.whatsapp.com/7d516563-45ac-4654-bc17-3a5a3dc0fd0f",
    description: "Parfait pour vos déplacements en style"
  },
  { 
    id: 4, 
    nom: "Sport Dynamique", 
    prix: 249, 
    image: "https://via.placeholder.com/blob:https://web.whatsapp.com/4f6aede4-0b41-490c-82bf-7a10e575728c300x200?text=Sport+Dynamique",
    description: "Énergisant et frais pour les actifs"
  },
  { 
    id: 5, 
    nom: "Luxe Suprême", 
    prix: 149, 
    image: "https://via.placeholder.com/blob:https://web.whatsapp.com/0ce9595c-f228-45c2-8d2d-831d498ad2cd?text=Luxe+Supr%C3%AAme",
    description: "L'excellence ultime en matière de parfumerie"
  },
  { 
    id: 6, 
    nom: "Voyage+ Élégance", 
    prix: 49.99, 
    image: "https://via.placeholder.com/300x200?text=Voyage%2B+El%C3%A9gance",
    description: "Élégance portable pour le voyageur moderne"
  },
];

export default function Packs() {
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState({});

  const handleAddToCart = (pack) => {
    addToCart(pack);
    setAddedItems((prev) => ({ ...prev, [pack.id]: true }));
    setTimeout(() => setAddedItems((prev) => ({ ...prev, [pack.id]: false })), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      
      {/* En-tête */}
      <div className="max-w-7xl mx-auto text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-400/20 mb-6">
          <svg className="w-8 h-8 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm4.707 5.707a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L8.414 10l1.293-1.293zm4 0a1 1 0 010 1.414L11.586 10l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Nos{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
            Collections
          </span>
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Découvrez notre sélection exclusive de packs cadeaux pour hommes, 
          soigneusement composés pour toutes les occasions.
        </p>
      </div>

      {/* Grille des packs */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packs.map((pack) => (
            <PackCard 
              key={pack.id}
              pack={pack}
              isAdded={addedItems[pack.id]}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>

      {/* Section CTA */}
      <div className="max-w-4xl mx-auto mt-20 text-center">
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-700">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Vous ne trouvez pas votre bonheur ?
          </h3>
          <p className="text-gray-300 mb-6">
            Contactez-nous pour une création sur mesure adaptée à vos besoins.
          </p>
          <button className="inline-flex items-center px-6 py-3 border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-medium rounded-lg transition-all duration-300 transform hover:scale-105">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
            Contact personnalisé
          </button>
        </div>
      </div>
    </div>
  );
}

// Composant Card réutilisable
function PackCard({ pack, isAdded, onAddToCart }) {
  return (
    <div className="group relative animate-fade-in-up">
      {/* Effet de glow au hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-400 to-amber-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
      
      <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden h-full transform transition-all duration-300 group-hover:scale-105 group-hover:border-amber-400/50">
        
        {/* Image */}
        <div className="relative overflow-hidden">
          <img 
            src={pack.image} 
            alt={pack.nom}
            className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-500"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-300"></div>
        </div>

        {/* Contenu */}
        <div className="p-6 flex flex-col h-48">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
              {pack.nom}
            </h3>
            <p className="text-gray-300 text-sm mb-4 line-clamp-2">
              {pack.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-amber-400">
                {pack.prix}€
              </span>
            </div>
            
            <button
              onClick={() => onAddToCart(pack)}
              className={`group relative inline-flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                isAdded
                  ? "bg-green-500 text-white shadow-lg shadow-green-500/25"
                  : "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white shadow-lg hover:shadow-amber-500/25"
              }`}
            >
              {isAdded ? (
                <>
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Ajouté !
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z"/>
                  </svg>
                  Ajouter
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}