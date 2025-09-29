// // src/components/RezervimPage.js
// import React, { useState } from "react";
// import api from "../services/api";

// const RezervimPage = () => {
//   const [dataRezervimit, setDataRezervimit] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const klientId = localStorage.getItem("klientId");
//     const berberId = localStorage.getItem("berberId");

//     if (!klientId || !berberId) {
//       alert("Ju lutemi sigurohuni që të jeni të kyçur dhe të keni zgjedhur një berber.");
//       return;
//     }

//     if (new Date(dataRezervimit) <= new Date()) {
//       alert("Rezervimi duhet të jetë në një datë dhe orë të ardhshme.");
//       return;
//     }

//     const rezervim = {
//       klientId: parseInt(klientId),
//       berberId: parseInt(berberId),
//       dataRezervimit,
//     };

//     try {
//       await api.post("/Rezervimet", rezervim);
//       alert("Rezervimi u krijua me sukses!");
//     } catch (error) {
//       console.error("Gabim gjatë krijimit të rezervimit:", error);
//       alert("Gabim gjatë krijimit të rezervimit.");
//     }
//   };

//   return (
//     <div>
//       <h2>Krijo Rezervim</h2>
//       <form onSubmit={handleSubmit}>
//         <label>Zgjidh datën dhe orën:</label><br />
//         <input
//           type="datetime-local"
//           value={dataRezervimit}
//           onChange={(e) => setDataRezervimit(e.target.value)}
//           required
//         /><br /><br />
//         <button type="submit">Rezervo</button>
//       </form>
//     </div>
//   );
// };

// export default RezervimPage;
// src/components/RezervimPage.js
import React, { useState, useEffect } from "react";
import api from "../services/api";

const RezervimPage = () => {
  const [dataRezervimit, setDataRezervimit] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const klientId = localStorage.getItem("klientId");
    const berberId = localStorage.getItem("berberId");

    if (!klientId || !berberId) {
      alert(
        "Ju lutemi sigurohuni që të jeni të kyçur dhe të keni zgjedhur një berber."
      );
      return;
    }

    if (new Date(dataRezervimit) <= new Date()) {
      alert("Rezervimi duhet të jetë në një datë dhe orë të ardhshme.");
      return;
    }

    const rezervim = {
      klientId: parseInt(klientId),
      berberId: parseInt(berberId),
      dataRezervimit,
    };

    try {
      await api.post("/Rezervimet", rezervim);
      alert("Rezervimi u krijua me sukses!");
      setDataRezervimit("");
    } catch (error) {
      console.error("Gabim gjatë krijimit të rezervimit:", error);
      alert("Gabim gjatë krijimit të rezervimit.");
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
    maxWidth: 480,
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(8px)",
    borderRadius: 20,
    boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
    padding: 28,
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

  const formGrid = { display: "grid", gap: 14 };
  const row = { display: "grid", gap: 6 };
  const label = { fontSize: ".95rem", fontWeight: 600, color: "#0f172a" };

  const field = {
    height: 46,
    borderRadius: 12,
    border: "1px solid rgba(15,23,42,0.08)",
    background: "rgba(255,255,255,0.9)",
    boxShadow: "0 1px 0 rgba(0,0,0,0.02) inset",
    padding: "0 14px",
    fontSize: "1rem",
    outline: "none",
    transition: "box-shadow .2s, border-color .2s, transform .05s",
    width: "100%",
  };
  const onFieldFocus = (e) => {
    e.currentTarget.style.boxShadow = "0 0 0 4px rgba(58,134,255,0.20)";
    e.currentTarget.style.borderColor = "rgba(58,134,255,0.45)";
  };
  const onFieldBlur = (e) => {
    e.currentTarget.style.boxShadow = "0 1px 0 rgba(0,0,0,0.02) inset";
    e.currentTarget.style.borderColor = "rgba(15,23,42,0.08)";
  };

  const btn = {
    height: 46,
    border: "none",
    borderRadius: 12,
    fontWeight: 800,
    fontSize: "1rem",
    letterSpacing: ".3px",
    cursor: "pointer",
    color: "#0f172a",
    background: "linear-gradient(135deg, #3a86ff, #a8dadc)",
    transition: "transform .05s, box-shadow .2s, opacity .2s",
    marginTop: 10,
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
        <h2 style={titleStyle}>Krijo Rezervim</h2>
        <div style={subtitleStyle}>📅</div>

        <form onSubmit={handleSubmit} style={formGrid}>
          <div style={row}>
            <label style={label}>Zgjidh datën dhe orën</label>
            <input
              type="datetime-local"
              value={dataRezervimit}
              onChange={(e) => setDataRezervimit(e.target.value)}
              required
              style={field}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>

          <button
            type="submit"
            style={btn}
            onMouseOver={onBtnOver}
            onMouseOut={onBtnOut}
          >
            Rezervo
          </button>
        </form>
      </div>
    </div>
  );
};

export default RezervimPage;
