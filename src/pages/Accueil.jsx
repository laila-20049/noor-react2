import React from "react";
import { Link } from "react-router-dom";

export default function Accueil() {
  return (
    <div className="container" style={{ paddingTop: "120px", paddingBottom: "100px" }}>
      
      {/* Section Hero */}
      <div className="text-center mb-5">
        <h1 className="display-4">
          Bienvenue sur <span className="text-primary">NoortoShop</span>
        </h1>
        <p className="lead">
          Découvrez nos <strong>packs cadeaux pour hommes</strong> :
          2 parfums, boîte élégante, montre et parfois un bracelet.
        </p>
        <Link to="/packs" className="btn btn-primary btn-lg mt-3">
          Explorer les packs <i className="bi bi-arrow-right-circle ms-2"></i>
        </Link>
      </div>

      {/* Section Features / Avantages */}
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-stars fs-1 text-warning mb-3"></i>
              <h5 className="card-title">Qualité Premium</h5>
              <p className="card-text">
                Tous nos parfums sont sélectionnés avec soin pour un rendu luxueux.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-gift fs-1 text-success mb-3"></i>
              <h5 className="card-title">Packaging Soigné</h5>
              <p className="card-text">
                Chaque pack est présenté dans une boîte élégante prête à offrir.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-clock fs-1 text-info mb-3"></i>
              <h5 className="card-title">Livraison Rapide</h5>
              <p className="card-text">
                Recevez votre commande rapidement grâce à notre service fiable.
              </p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
