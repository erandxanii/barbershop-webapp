// import React, { useState } from "react";
// import api from "../services/api";

// import { useNavigate } from "react-router-dom";


// const KlientiRegister = () => {
//   const [formData, setFormData] = useState({ emri: "", email: "", password: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await api.post("/Klientet", formData);
//       alert("Regjistrimi u krye me sukses!");
// navigate("/login");
//       setFormData({ emri: "", email: "", password: "" });
//     } catch (error) {
//       console.error("Gabim gjatë regjistrimit:", error);
//       alert("Gabim gjatë regjistrimit.");
//     }
//   };

//   return (
//     <div>
//       <h2>Regjistro Klient</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="emri" placeholder="Emri" value={formData.emri} onChange={handleChange} required /><br />
//         <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required /><br />
//         <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required /><br />
//         <button type="submit">Regjistrohu</button>
//       </form>
//     </div>
//   );
// };

// export default KlientiRegister;
import React, { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const KlientiRegister = () => {
  const [formData, setFormData] = useState({ emri: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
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

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/Klientet", formData);
      alert("Regjistrimi u krye me sukses!");
      setFormData({ emri: "", email: "", password: "" });
      navigate("/login");
    } catch (error) {
      console.error("Gabim gjatë regjistrimit:", error);
      alert("Gabim gjatë regjistrimit.");
    } finally {
      setLoading(false);
    }
  };

  // ---------- STILET ----------
  const pageStyle = {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #a8dadc, #ffffff, #ff6b6b)", // kaltër e lehtë → bardhë → kuq i lehtë
    fontFamily:
      "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    padding: "24px",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "520px",
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(8px)",
    borderRadius: "20px",
    boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
    padding: "20px",

  };

  const titleStyle = {
    margin: 0,
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#111827",
    letterSpacing: "0.5px",
  };

  const subtitleStyle = { textAlign: "center", marginTop: 6, marginBottom: 22, fontSize: 28 };

  const formGrid = { display: "grid", gridTemplateColumns: "1fr", gap: 14 };

  const labelStyle = {
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "#0f172a",
    marginBottom: 6,
    display: "block",
  };

  const fieldBase = {
    width: "80%",
    height: 44,
    borderRadius: 12,
    border: "1px solid rgba(15,23,42,0.08)",
    background: "rgba(255,255,255,0.9)",
    boxShadow: "0 1px 0 rgba(0,0,0,0.02) inset",
    padding: "0 14px",
    fontSize: "1rem",
    outline: "none",
    transition: "box-shadow .2s, border-color .2s, transform .05s",
  };

  const inputStyle = { ...fieldBase };

  const onFieldFocus = (e) => {
    e.currentTarget.style.boxShadow = "0 0 0 4px rgba(58,134,255,0.20)";
    e.currentTarget.style.borderColor = "rgba(58,134,255,0.45)";
  };
  const onFieldBlur = (e) => {
    e.currentTarget.style.boxShadow = "0 1px 0 rgba(0,0,0,0.02) inset";
    e.currentTarget.style.borderColor = "rgba(15,23,42,0.08)";
  };

  const btnStyle = {
    width: "100%",
    height: 48,
    border: "none",
    borderRadius: 12,
    fontWeight: 800,
    fontSize: "1rem",
    letterSpacing: "0.3px",
    cursor: "pointer",
    color: "#0f172a",
    background: "linear-gradient(135deg, #3a86ff, #a8dadc)",
    transition: "transform .05s, box-shadow .2s, opacity .2s",
    marginTop: 8,
  };

  const onBtnOver = (e) => {
    e.currentTarget.style.boxShadow = "0 10px 22px rgba(58,134,255,0.35)";
    e.currentTarget.style.transform = "translateY(-1px)";
  };
  const onBtnOut = (e) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  const row = { display: "grid", gap: 6 };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Regjistro Klient</h2>
        <div style={subtitleStyle}>💈</div>

        <form onSubmit={handleSubmit} style={formGrid}>
          <div style={row}>
            <label style={labelStyle}>Emri</label>
            <input
              name="emri"
              placeholder="Emri"
              value={formData.emri}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>

          <div style={row}>
            <label style={labelStyle}>Email</label>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>

          <div style={row}>
            <label style={labelStyle}>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            style={btnStyle}
            onMouseOver={onBtnOver}
            onMouseOut={onBtnOut}
            disabled={loading}
          >
            {loading ? "Duke u regjistruar..." : "Regjistrohu"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default KlientiRegister;
