import React from "react";
import { Link } from "react-router-dom";

export default function Accueil() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      
      {/* Section Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Bienvenue sur{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 animate-pulse">
              NoortoShop
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
            Découvrez nos <strong className="text-amber-400">packs cadeaux pour hommes</strong> :
            2 parfums exclusifs, boîte élégante, montre design et parfois un bracelet raffiné.
          </p>
          
          <Link 
            to="/packs" 
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-lg shadow-lg hover:shadow-amber-500/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          >
            Explorer les packs
            <svg 
              className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Section Features / Avantages */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            }
            title="Qualité Premium"
            description="Tous nos parfums sont sélectionnés avec soin par des experts pour un rendu luxueux et durable."
            color="from-yellow-400 to-amber-500"
          />

          <FeatureCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            }
            title="Packaging Soigné"
            description="Chaque pack est présenté dans une boîte élégante et raffinée, prête à offrir pour toutes occasions."
            color="from-green-400 to-emerald-500"
          />

          <FeatureCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            }
            title="Livraison Rapide"
            description="Recevez votre commande en 24-48h grâce à notre service de livraison express et fiable."
            color="from-blue-400 to-cyan-500"
          />
        </div>
      </div>

      {/* Section CTA supplémentaire */}
      <div className="max-w-4xl mx-auto mt-20 text-center">
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Prêt à trouver le pack parfait ?
          </h2>
          <p className="text-gray-300 mb-6">
            Parcourez notre collection exclusive et surprenez vos proches avec des cadeaux uniques.
          </p>
          <Link 
            to="/packs" 
            className="inline-flex items-center px-6 py-3 border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Découvrir la collection
          </Link>
        </div>
      </div>
    </div>
  );
}

// Composant FeatureCard réutilisable
function FeatureCard({ icon, title, description, color }) {
  return (
    <div className="group relative">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-400 to-amber-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
      <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 h-full transform transition-all duration-300 group-hover:scale-105 group-hover:border-amber-400/50">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-r ${color} mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {icon}
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-300 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}