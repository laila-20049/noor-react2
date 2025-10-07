import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
      <div className="container">
        <Link className="navbar-brand" to="/">NoortoShop</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Accueil</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/packs">Packs</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/panier">Panier</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/apropos">À propos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
