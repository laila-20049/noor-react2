import React from "react";

export default function APropos() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      
      {/* En-tête */}
      <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-400/20 mb-6">
          <svg className="w-8 h-8 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </div>
        
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          À propos de{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
            NoortoShop
          </span>
        </h2>
        
        <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
          NoortoShop est une boutique spécialisée dans les{" "}
          <strong className="text-amber-400">packs cadeaux pour hommes</strong>. 
          Nous proposons des produits soigneusement sélectionnés pour offrir élégance, 
          qualité et une expérience d'achat exceptionnelle.
        </p>
      </div>

      {/* Section valeurs */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ValueCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            }
            title="Qualité Excellence"
            description="Tous nos produits sont rigoureusement sélectionnés pour leur qualité premium, leur design élégant et leur durabilité exceptionnelle."
            gradient="from-yellow-400 to-amber-500"
            delay="100"
          />

          <ValueCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            }
            title="Passion Authentique"
            description="Chaque pack est préparé avec amour et attention pour offrir une expérience unique et mémorable à nos clients les plus exigeants."
            gradient="from-red-400 to-pink-500"
            delay="200"
          />

          <ValueCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            }
            title="Confiance Totale"
            description="Nous garantissons une livraison rapide, un service client réactif et une relation de confiance durable avec chacun de nos clients."
            gradient="from-blue-400 to-cyan-500"
            delay="300"
          />
        </div>
      </div>

      {/* Section histoire supplémentaire */}
      <div className="max-w-4xl mx-auto mt-20">
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Notre Histoire
              </h3>
              <p className="text-gray-300 mb-4">
                Fondé avec la vision de révolutionner l'art d'offrir, NoortoShop s'engage 
                à fournir des packs cadeaux qui allient sophistication et praticité.
              </p>
              <p className="text-gray-300">
                Notre équipe de passionné(e)s sélectionne minutieusement chaque produit 
                pour garantir une expérience inoubliable à nos clients.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-amber-400 mb-1">1000+</div>
                <div className="text-sm text-gray-300">Clients Satisfaits</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-amber-400 mb-1">50+</div>
                <div className="text-sm text-gray-300">Packs Exclusifs</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-amber-400 mb-1">24h</div>
                <div className="text-sm text-gray-300">Livraison Express</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-amber-400 mb-1">5★</div>
                <div className="text-sm text-gray-300">Avis Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Composant ValueCard réutilisable
function ValueCard({ icon, title, description, gradient, delay }) {
  return (
    <div 
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-400 to-amber-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
      <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 h-full transform transition-all duration-300 group-hover:scale-105 group-hover:border-amber-400/50">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-r ${gradient} mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {icon}
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
          {description}
        </p>
      </div>
    </div>
  );
}