import React from "react";

export default function APropos() {
  return (
    <div className="container" style={{ paddingTop: "120px", paddingBottom: "100px" }}>
      
      <div className="text-center mb-5">
        <h2 className="display-5">
          <i className="bi bi-info-circle-fill me-2"></i> À propos de <span className="text-primary">NoortoShop</span>
        </h2>
        <p className="lead">
          NoortoShop est une boutique spécialisée dans les <strong>packs cadeaux pour hommes</strong>. 
          Nous proposons des produits soigneusement sélectionnés pour offrir élégance et qualité.
        </p>
      </div>

      {/* Section valeurs */}
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-award fs-1 text-warning mb-3"></i>
              <h5 className="card-title">Qualité</h5>
              <p className="card-text">
                Tous nos produits sont choisis pour leur qualité premium et leur design élégant.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-heart-fill fs-1 text-danger mb-3"></i>
              <h5 className="card-title">Passion</h5>
              <p className="card-text">
                Chaque pack est préparé avec soin pour offrir une expérience unique à nos clients.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <i className="bi bi-people-fill fs-1 text-info mb-3"></i>
              <h5 className="card-title">Confiance</h5>
              <p className="card-text">
                Nous assurons une livraison rapide et un service client attentif et fiable.
              </p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
