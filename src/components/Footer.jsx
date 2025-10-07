import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/* Texte de copyright */}
        <div className="mb-2 mb-md-0">
          &copy; {new Date().getFullYear()} <strong>NoortoShop</strong>. Tous droits réservés.
        </div>

        {/* Liens sociaux ou contact */}
        <div>
          <a href="#" className="text-white me-3">
            <i className="bi bi-facebook fs-5"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="bi bi-instagram fs-5"></i>
          </a>
          <a href="mailto:contact@noortoshop.com" className="text-white">
            <i className="bi bi-envelope-fill fs-5"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
