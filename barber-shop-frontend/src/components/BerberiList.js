import React, { useEffect, useState } from "react";
import api from "../services/api";

const BerberiList = () => {
  const [berberet, setBerberet] = useState([]);

  useEffect(() => {
    const fetchBerberet = async () => {
      try {
        const response = await api.get("/Berberet");
        setBerberet(response.data);
      } catch (error) {
        console.error("Gabim gjatë marrjes së berberëve:", error);
      }
    };

    fetchBerberet();
  }, []);

  return (
    <div>
      <h2>Lista e Berberëve</h2>
      <ul>
        {berberet.map((berber) => (
          <li key={berber.id}>
            <strong>{berber.emri}</strong> — {berber.specializimi} 📞 {berber.numriTelefonit}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BerberiList;
