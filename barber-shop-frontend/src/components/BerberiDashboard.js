

// import React, { useEffect, useState } from "react";
// import api from "../services/api";

// const BerberiDashboard = () => {
//   const [rezervimet, setRezervimet] = useState([]);
//   const berberId = localStorage.getItem("berberId");

//   useEffect(() => {
//     const fetchRezervimet = async () => {
//       try {
//         const res = await api.get("/Rezervimet");
//         const rezervimetEFiltruara = res.data.filter(
//           (r) => r.berberId.toString() === berberId
//         );
//         setRezervimet(rezervimetEFiltruara);
//       } catch (error) {
//         console.error("Gabim gjatë marrjes së rezervimeve:", error);
//       }
//     };

//     fetchRezervimet();
//   }, [berberId]);

//   const deleteRezervimi = async (id) => {
//     try {
//       await api.delete(`/Rezervimet/${id}`);
//       setRezervimet(rezervimet.filter((r) => r.id !== id));
//       alert("Rezervimi u anulua me sukses!");
//     } catch (error) {
//       console.error("Gabim gjatë anulimit të rezervimit:", error);
//       alert("Gabim gjatë anulimit të rezervimit.");
//     }
//   };

//   return (
//     <div>
//       <h2>Paneli i Berberit</h2>
//       {rezervimet.length === 0 ? (
//         <p>Nuk ka rezervime për këtë berber.</p>
//       ) : (
//         rezervimet.map((rezervim) => (
//           <div key={rezervim.id} style={{ marginBottom: "10px" }}>
//             <p><strong>Data:</strong> {new Date(rezervim.dataRezervimit).toLocaleString()}</p>
//             <p><strong>Klienti:</strong> {rezervim.klienti?.emri}</p>
//             <button onClick={() => deleteRezervimi(rezervim.id)}>Anulo</button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default BerberiDashboard;

import React, { useEffect, useState } from "react";
import api from "../services/api";

const BerberiDashboard = () => {
  const [rezervimet, setRezervimet] = useState([]);
  const [loading, setLoading] = useState(true);
  const berberId = localStorage.getItem("berberId");

  // Reset i body (hiq background-image & margin)
  useEffect(() => {
    const prevMargin = document.body.style.margin;
    const prevBg = document.body.style.background;
    const prevBgImg = document.body.style.backgroundImage;
    document.body.style.margin = "0";
    document.body.style.background = "transparent";
    document.body.style.backgroundImage = "none";
    return () => {
      document.body.style.margin = prevMargin;
      document.body.style.background = prevBg;
      document.body.style.backgroundImage = prevBgImg;
    };
  }, []);

  useEffect(() => {
    const fetchRezervimet = async () => {
      try {
        const res = await api.get("/Rezervimet");
        const filtruar = res.data.filter((r) => r.berberId.toString() === berberId);
        setRezervimet(filtruar);
      } catch (error) {
        console.error("Gabim gjatë marrjes së rezervimeve:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRezervimet();
  }, [berberId]);

  const deleteRezervimi = async (id) => {
    try {
      await api.delete(`/Rezervimet/${id}`);
      setRezervimet(rezervimet.filter((r) => r.id !== id));
      alert("Rezervimi u anulua me sukses!");
    } catch (error) {
      console.error("Gabim gjatë anulimit të rezervimit:", error);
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

  const subtitleStyle = { textAlign: "center", marginBottom: 22, fontSize: 28 };

  const list = { display: "grid", gap: 14, maxHeight: 480, overflowY: "auto" };

  const item = {
    background: "rgba(255,255,255,0.85)",
    border: "1px solid rgba(15,23,42,0.08)",
    borderRadius: 16,
    padding: 16,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  };

  const btn = {
    marginTop: 10,
    height: 42,
    border: "none",
    borderRadius: 12,
    fontWeight: 700,
    fontSize: "0.95rem",
    letterSpacing: ".3px",
    cursor: "pointer",
    color: "#111",
    background: "linear-gradient(135deg, #ff6b6b, #ffc9c9)",
    transition: "transform .05s, box-shadow .2s, opacity .2s",
  };
  const onBtnOver = (e) => {
    e.currentTarget.style.boxShadow = "0 10px 22px rgba(255,107,107,0.35)";
    e.currentTarget.style.transform = "translateY(-1px)";
  };
  const onBtnOut = (e) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Paneli i Berberit</h2>
        <div style={subtitleStyle}>💈</div>

        {loading ? (
          <div style={{ textAlign: "center", opacity: 0.75 }}>Duke ngarkuar…</div>
        ) : rezervimet.length === 0 ? (
          <div style={{ textAlign: "center", opacity: 0.8 }}>
            Nuk ka rezervime për këtë berber.
          </div>
        ) : (
          <div style={list}>
            {rezervimet.map((rez) => (
              <div key={rez.id} style={item}>
                <p>
                  <strong>Data:</strong>{" "}
                  {new Date(rez.dataRezervimit).toLocaleString()}
                </p>
                <p>
                  <strong>Klienti:</strong> {rez.klienti?.emri}
                </p>
                <button
                  style={btn}
                  onMouseOver={onBtnOver}
                  onMouseOut={onBtnOut}
                  onClick={() => deleteRezervimi(rez.id)}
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

export default BerberiDashboard;
