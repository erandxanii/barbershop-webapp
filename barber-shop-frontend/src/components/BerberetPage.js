// // src/components/BerberetPage.js
// import React, { useEffect, useState } from "react";
// import api from "../services/api";
// import { useNavigate } from "react-router-dom";

// const BerberetPage = () => {
//   const [berberet, setBerberet] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchBerberet = async () => {
//       try {
//         const res = await api.get("/Berberet");
//         setBerberet(res.data);
//       } catch (error) {
//         console.error("Gabim gjatë marrjes së berberëve:", error);
//       }
//     };
//     fetchBerberet();
//   }, []);

//   const handleSelect = (berberId) => {
//     localStorage.setItem("berberId", berberId);
//     navigate("/rezervim");
//   };

//   return (
//     <div>
//       <h2>Zgjedh Berberin</h2>
//       {berberet.length === 0 ? (
//         <p>Nuk ka berberë të regjistruar.</p>
//       ) : (
//         <ul>
//           {berberet.map((b) => (
//             <li key={b.id} style={{ marginBottom: "10px" }}>
//               <strong>{b.emri}</strong> - {b.specializimi}<br />
//               <button onClick={() => handleSelect(b.id)}>Zgjedh</button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default BerberetPage;
// src/components/BerberetPage.js
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const BerberetPage = () => {
  const [berberet, setBerberet] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
    const fetchBerberet = async () => {
      try {
        const res = await api.get("/Berberet");
        setBerberet(res.data || []);
      } catch (error) {
        console.error("Gabim gjatë marrjes së berberëve:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBerberet();
  }, []);

  const handleSelect = (berberId) => {
    localStorage.setItem("berberId", berberId);
    navigate("/rezervim");
  };

  // -------- STILET --------
  const pageStyle = {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #a8dadc, #ffffff, #ff6b6b)", // kaltër e lehtë → bardhë → kuq i lehtë
    fontFamily:
      "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    padding: 24,
  };

  const cardStyle = {
    width: "100%",
    maxWidth: 980,
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(8px)",
    borderRadius: 20,
    boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
    padding: 24,
  };

  const titleStyle = {
    margin: "0 0 6px 0",
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#111827",
    letterSpacing: ".4px",
  };

  const subtitleStyle = { textAlign: "center", marginBottom: 20, fontSize: 28 };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 14,
  };

  const item = {
    background: "rgba(255,255,255,0.8)",
    border: "1px solid rgba(15,23,42,0.08)",
    borderRadius: 16,
    padding: 16,
    display: "grid",
    gap: 8,
  };

  const name = { fontWeight: 800, fontSize: "1.05rem", color: "#0f172a" };
  const spec = { opacity: 0.9 };

  const btn = {
    height: 42,
    border: "none",
    borderRadius: 12,
    fontWeight: 800,
    fontSize: "0.95rem",
    letterSpacing: ".3px",
    cursor: "pointer",
    color: "#0f172a",
    background: "linear-gradient(135deg, #3a86ff, #a8dadc)",
    transition: "transform .05s, box-shadow .2s, opacity .2s",
    marginTop: 4,
  };
  const onBtnOver = (e) => {
    e.currentTarget.style.boxShadow = "0 10px 22px rgba(58,134,255,0.35)";
    e.currentTarget.style.transform = "translateY(-1px)";
  };
  const onBtnOut = (e) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Zgjedh Berberin</h2>
        <div style={subtitleStyle}>💈</div>

        {loading ? (
          <div style={{ textAlign: "center", opacity: 0.75 }}>Duke ngarkuar…</div>
        ) : berberet.length === 0 ? (
          <div style={{ textAlign: "center", opacity: 0.8 }}>
            Nuk ka berberë të regjistruar.
          </div>
        ) : (
          <div style={grid}>
            {berberet.map((b) => (
              <div key={b.id} style={item}>
                <div style={name}>{b.emri}</div>
                <div style={spec}>{b.specializimi}</div>
                <button
                  style={btn}
                  onMouseOver={onBtnOver}
                  onMouseOut={onBtnOut}
                  onClick={() => handleSelect(b.id)}
                >
                  Zgjedh
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BerberetPage;
