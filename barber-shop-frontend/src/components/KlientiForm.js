import React, { useState } from "react";
import api from "../services/api";

const KlientiForm = () => {
  const [formData, setFormData] = useState({
    emri: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Kontrollo nese emaili ekziston ne databazen lokale (frontend)
    const klientetRes = await api.get("/Klientet");
    const ekzistonEmaili = klientetRes.data.some((k) => k.email === formData.email);
  
    if (ekzistonEmaili) {
      alert("Ky email ekziston tashmë!");
      return;
    }
  
    try {
      await api.post("/Klientet", formData);
      alert("Klienti u regjistrua me sukses!");
      setFormData({ emri: "", email: "", password: "" });
    } catch (error) {
      console.error("Gabim gjatë regjistrimit të klientit:", error);
      alert("Dështoi regjistrimi.");
    }
  };
  

  return (
    <div>
      <h2>Regjistro Klientin</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="emri"
          placeholder="Emri"
          value={formData.emri}
          onChange={handleChange}
          required
        /><br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        /><br />
        <input
          type="password"
          name="password"
          placeholder="Fjalëkalimi"
          value={formData.password}
          onChange={handleChange}
          required
        /><br />
        <button type="submit">Shto Klient</button>
      </form>
    </div>
  );
};

export default KlientiForm;
