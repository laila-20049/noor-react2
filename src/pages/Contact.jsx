import React, { useState, useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Contact = () => {
  const { cartItems, total } = useContext(CartContext);

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nom || !email || !tel) {
      setStatus("⚠️ Veuillez remplir tous les champs !");
      return;
    }

    const data = {
      client: { nom, email, tel },
      items: cartItems,
      total,
    };

    try {
      const response = await fetch(
        "https://docs.google.com/spreadsheets/d/1QJrU7lyq5iaIw88Y9fjLpsYLlaVScgWz2UGXnRr2TRc/edit?usp=drivesdk",
        {
          method: "POST",
          body: JSON.stringify(data),
        }
      );

      if (response.ok) {
        setStatus("✅ Merci ! Votre commande a été envoyée avec succès.");
        setNom("");
        setEmail("");
        setTel("");
      } else {
        setStatus("❌ Erreur lors de l’envoi. Réessayez plus tard.");
      }
    } catch (error) {
      setStatus("⚠️ Une erreur est survenue. Vérifiez votre connexion.");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">
        <i className="bi bi-envelope-fill text-primary"></i> Contact & Commande
      </h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
            <div className="mb-3">
              <label className="form-label">Nom complet</label>
              <input
                type="text"
                className="form-control"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Entrez votre nom"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Adresse e-mail</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@email.com"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Téléphone</label>
              <input
                type="tel"
                className="form-control"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                placeholder="+212 6 00 00 00 00"
                required
              />
            </div>

            <hr />

            <h5 className="mb-3">
              <i className="bi bi-cart-check-fill text-success"></i> Résumé de votre commande
            </h5>

            {cartItems.length === 0 ? (
              <p className="text-muted">Aucun produit dans le panier.</p>
            ) : (
              <ul className="list-group mb-3">
                {cartItems.map((item, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between">
                    {item.name} <span>{item.price} MAD</span>
                  </li>
                ))}
                <li className="list-group-item d-flex justify-content-between fw-bold">
                  Total : <span>{total} MAD</span>
                </li>
              </ul>
            )}

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={cartItems.length === 0}
            >
              <i className="bi bi-send-fill"></i> Envoyer la commande
            </button>

            {status && <p className="mt-3 text-center">{status}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
