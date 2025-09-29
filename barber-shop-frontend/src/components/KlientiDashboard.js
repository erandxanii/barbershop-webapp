// // KlientiDashboard.js
// import React, { useEffect, useState } from "react";
// import api from "../services/api";
// import { useNavigate } from "react-router-dom";

// const KlientiDashboard = () => {
//   const [rezervimet, setRezervimet] = useState([]);
//   const navigate = useNavigate();
//   const klientId = localStorage.getItem("klientId");

//   useEffect(() => {
//     fetchRezervimet();
//   }, []);

//   const fetchRezervimet = async () => {
//     try {
//       const res = await api.get("/Rezervimet");
//       const filtruar = res.data.filter((r) => r.klientId === Number(klientId));
//       setRezervimet(filtruar);
//     } catch (err) {
//       console.error("Gabim gjatë marrjes së rezervimeve:", err);
//     }
//   };

//   const deleteRezervimi = async (id) => {
//     try {
//       await api.delete(`/Rezervimet/${id}`);
//       alert("Rezervimi u anulua me sukses!");
//       fetchRezervimet();
//     } catch (err) {
//       console.error("Gabim gjatë anulimit:", err);
//     }
//   };

//   return (
//     <div>
//       <h2>Dashboard i Klientit</h2>
//       <button onClick={() => navigate("/berberet")}>Zgjedh Berberin</button>
//       <h3>Rezervimet e mia</h3>
//       {rezervimet.map((reservim) => (
//   <div key={reservim.id} style={{ marginBottom: "10px" }}>
//     <p>
//       <strong>Data:</strong> {new Date(reservim.dataRezervimit).toLocaleString()}
//     </p>
//     <p>
//       <strong>Berberi:</strong> {reservim.berberi?.emri}
//     </p>
//     <button onClick={() => deleteRezervimi(reservim.id)}>Anulo</button>
//   </div>
// ))}

//     </div>
//   );
// };

// export default KlientiDashboard;


// KlientiDashboard.js
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const KlientiDashboard = () => {
  const [rezervimet, setRezervimet] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const klientId = localStorage.getItem("klientId");

  useEffect(() => {
    fetchRezervimet();
  }, []);

  const fetchRezervimet = async () => {
    try {
      const res = await api.get("/Rezervimet");
      const filtruar = res.data.filter((r) => r.klientId === Number(klientId));
      setRezervimet(filtruar);
    } catch (err) {
      console.error("Gabim gjatë marrjes së rezervimeve:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteRezervimi = async (id) => {
    try {
      await api.delete(`/Rezervimet/${id}`);
      alert("Rezervimi u anulua me sukses!");
      fetchRezervimet();
    } catch (err) {
      console.error("Gabim gjatë anulimit:", err);
      alert("Gabim gjatë anulimit të rezervimit.");
    }
  };

  // -------- STILET --------
  const pageStyle = {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #a8dadc, #ffffff, #ff6b6b)",
    fontFamily:
      "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    padding: 24,
  };

  const cardStyle = {
    width: "100%",
    maxWidth: 820,
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(8px)",
    borderRadius: 20,
    boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
    padding: 24,
  };

  const titleStyle = {
    margin: "0 0 12px 0",
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#111827",
    letterSpacing: ".3px",
  };

  const subtitleStyle = { textAlign: "center", marginBottom: 20, fontSize: 28 };

  const actionBtn = {
    display: "block",
    margin: "0 auto 20px auto",
    height: 44,
    padding: "0 22px",
    border: "none",
    borderRadius: 12,
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    color: "#0f172a",
    background: "linear-gradient(135deg, #3a86ff, #a8dadc)",
    transition: "transform .05s, box-shadow .2s",
  };
  const onBtnOver = (e) => {
    e.currentTarget.style.boxShadow = "0 10px 22px rgba(58,134,255,0.35)";
    e.currentTarget.style.transform = "translateY(-1px)";
  };
  const onBtnOut = (e) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  const list = { display: "grid", gap: 14, maxHeight: 420, overflowY: "auto" };

  const item = {
    background: "rgba(255,255,255,0.85)",
    border: "1px solid rgba(15,23,42,0.08)",
    borderRadius: 16,
    padding: 16,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  };

  const deleteBtn = {
    marginTop: 8,
    height: 40,
    border: "none",
    borderRadius: 12,
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
    color: "#111",
    background: "linear-gradient(135deg, #ff6b6b, #ffc9c9)",
    transition: "transform .05s, box-shadow .2s",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Dashboard i Klientit</h2>
        <div style={subtitleStyle}>💈</div>

        <button
          style={actionBtn}
          onMouseOver={onBtnOver}
          onMouseOut={onBtnOut}
          onClick={() => navigate("/berberet")}
        >
          Zgjedh Berberin
        </button>

        <h3 style={{ textAlign: "center", marginBottom: 14 }}>Rezervimet e mia</h3>

        {loading ? (
          <div style={{ textAlign: "center", opacity: 0.75 }}>Duke ngarkuar…</div>
        ) : rezervimet.length === 0 ? (
          <div style={{ textAlign: "center", opacity: 0.8 }}>
            Nuk ka rezervime për këtë klient.
          </div>
        ) : (
          <div style={list}>
            {rezervimet.map((reservim) => (
              <div key={reservim.id} style={item}>
                <p>
                  <strong>Data:</strong>{" "}
                  {new Date(reservim.dataRezervimit).toLocaleString()}
                </p>
                <p>
                  <strong>Berberi:</strong> {reservim.berberi?.emri}
                </p>
                <button
                  style={deleteBtn}
                  onMouseOver={onBtnOver}
                  onMouseOut={onBtnOut}
                  onClick={() => deleteRezervimi(reservim.id)}
                >
                  Anulo
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default KlientiDashboard;
