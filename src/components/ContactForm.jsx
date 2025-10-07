import React, { useState } from "react";

export default function ContactForm({ cartItems }) {
  const [form, setForm] = useState({ nom: "", email: "", tel: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const total = cartItems.reduce((s, i) => s + i.prix * i.qty, 0);
    const data = { client: form, items: cartItems, total };

    try {
      await fetch("https://script.google.com/macros/s/AKfycbyv3t0-hwFpmDjv7Khv6F8g9CzJmR8cK2i3kE4w/exec", {
        method: "POST",
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
    }
  };

  if (submitted)
    return <p className="text-success text-center">Merci ! Votre commande a été envoyée.</p>;

  return (
    <form onSubmit={handleSubmit} className="w-100 mx-auto" style={{ maxWidth: "500px" }}>
      <div className="mb-3">
        <label className="form-label">Nom</label>
        <input
          type="text"
          name="nom"
          className="form-control"
          value={form.nom}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Téléphone</label>
        <input
          type="tel"
          name="tel"
          className="form-control"
          value={form.tel}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary w-100">
        <i className="bi bi-check-circle me-1"></i> Envoyer la commande
      </button>
    </form>
  );
}
