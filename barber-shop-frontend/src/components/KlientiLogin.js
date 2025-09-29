// import React, { useState, useEffect } from "react";
// import api from "../services/api";
// import { useNavigate } from "react-router-dom";

// const KlientiLogin = () => {
//   const [formData, setFormData] = useState({ email: "", password: "" });
//   const [klientet, setKlientet] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchKlientet = async () => {
//       try {
//         const res = await api.get("/Klientet");
//         setKlientet(res.data);
//       } catch (error) {
//         console.error("Gabim gjatë marrjes së klientëve:", error);
//       }
//     };
//     fetchKlientet();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const klient = klientet.find(
//       (k) =>
//         k.email.toLowerCase() === formData.email.toLowerCase() &&
//         k.password === formData.password
//     );

//     if (klient) {
//       localStorage.setItem("klientId", klient.id);
//       alert("Login i suksesshëm!");

//       // Navigim sipas ID-së
//       if (klient.id === 1) {
//         navigate("/admin-dashboard");
//       } else {
//         navigate("/klientidashboard");
//       }
//     } else {
//       alert("Email ose password i pasaktë.");
//     }
//   };

//   return (
//     <div>
//       <h2>Login Klienti</h2>
//       <form onSubmit={handleSubmit}>
//         <label>Email:</label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         /><br />
//         <label>Password:</label>
//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         /><br /><br />
//         <button type="submit">Kyçu</button>
//       </form>
//     </div>
//   );
// };

// export default KlientiLogin;
import React, { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const KlientiLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [klientet, setKlientet] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchKlientet = async () => {
      try {
        const res = await api.get("/Klientet");
        setKlientet(res.data);
      } catch (error) {
        console.error("Gabim gjatë marrjes së klientëve:", error);
      }
    };
    fetchKlientet();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const klient = klientet.find(
      (k) =>
        k.email.toLowerCase() === formData.email.toLowerCase() &&
        k.password === formData.password
    );

    if (klient) {
      localStorage.setItem("klientId", klient.id);
      alert("Login i suksesshëm!");

      if (klient.id === 1) {
        navigate("/admin-dashboard");
      } else {
        navigate("/klientidashboard");
      }
    } else {
      alert("Email ose password i pasaktë.");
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
    maxWidth: 420,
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
    height: 44,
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
        <h2 style={titleStyle}>Login Klienti</h2>
        <div style={subtitleStyle}>💈</div>

        <form onSubmit={handleSubmit} style={formGrid}>
          <div style={row}>
            <label style={label}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={field}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
              placeholder="Shkruaj email-in"
            />
          </div>

          <div style={row}>
            <label style={label}>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={field}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
              placeholder="Shkruaj fjalëkalimin"
            />
          </div>

          <button
            type="submit"
            style={btn}
            onMouseOver={onBtnOver}
            onMouseOut={onBtnOut}
          >
            Kyçu
          </button>
        </form>
      </div>
    </div>
  );
};

export default KlientiLogin;
