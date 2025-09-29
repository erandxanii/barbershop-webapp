// import React, { useState, useEffect } from "react";
// import api from "../services/api";

// const RezervimiForm = () => {
//   const [klientet, setKlientet] = useState([]);
//   const [berberet, setBerberet] = useState([]);
//   const [formData, setFormData] = useState({
//     klientId: "",
//     berberId: "",
//     dataRezervimit: "",
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const klientRes = await api.get("/Klientet");
//         const berberRes = await api.get("/Berberet");
//         setKlientet(klientRes.data);
//         setBerberet(berberRes.data);
//       } catch (error) {
//         console.error("Gabim gjatë marrjes së të dhënave:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     const dataSot = new Date();
//     const dataZgjedhur = new Date(formData.dataRezervimit);
  
//     if (dataZgjedhur <= dataSot) {
//       alert("Ju lutem zgjidhni një datë në të ardhmen.");
//       return;
//     }
  
//     try {
//       await api.post("/Rezervimet", formData);
//       alert("Rezervimi u krye me sukses!");
//       setFormData({ klientId: "", berberId: "", dataRezervimit: "" });
//     } catch (error) {
//       console.error("Gabim gjatë krijimit të rezervimit:", error);
//     }
//   };

//   return (
//     <div>
//       <h2>Krijo Rezervim</h2>
//       <form onSubmit={handleSubmit}>
//         <label>Klienti:</label><br />
//         <select name="klientId" value={formData.klientId} onChange={handleChange} required>
//           <option value="">Zgjedh klientin</option>
//           {klientet.map((k) => (
//             <option key={k.id} value={k.id}>
//               {k.emri} ({k.email})
//             </option>
//           ))}
//         </select><br /><br />

//         <label>Berberi:</label><br />
//         <select name="berberId" value={formData.berberId} onChange={handleChange} required>
//           <option value="">Zgjedh berberin</option>
//           {berberet.map((b) => (
//             <option key={b.id} value={b.id}>
//               {b.emri} — {b.specializimi}
//             </option>
//           ))}
//         </select><br /><br />

//         <label>Data dhe ora:</label><br />
//         <input
//           type="datetime-local"
//           name="dataRezervimit"
//           value={formData.dataRezervimit}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <button type="submit">Rezervo</button>
//       </form>
//     </div>
//   );
// };

// export default RezervimiForm;
import React, { useState, useEffect } from "react";
import api from "../services/api";

const RezervimiForm = () => {
  const [klientet, setKlientet] = useState([]);
  const [berberet, setBerberet] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    klientId: "",
    berberId: "",
    dataRezervimit: "",
  });

  // Hiq çdo background-image nga body dhe rregullo margin:0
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
    const fetchData = async () => {
      try {
        const [klientRes, berberRes] = await Promise.all([
          api.get("/Klientet"),
          api.get("/Berberet"),
        ]);
        setKlientet(klientRes.data || []);
        setBerberet(berberRes.data || []);
      } catch (error) {
        console.error("Gabim gjatë marrjes së të dhënave:", error);
        alert("S'po marrim të dhëna. Provo përsëri.");
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tani = new Date();
    const zgjedhur = new Date(formData.dataRezervimit);
    if (isNaN(zgjedhur.getTime()) || zgjedhur <= tani) {
      alert("Ju lutem zgjidhni një datë/ora në të ardhmen.");
      return;
    }
    try {
      setLoading(true);
      await api.post("/Rezervimet", formData);
      alert("Rezervimi u krye me sukses!");
      setFormData({ klientId: "", berberId: "", dataRezervimit: "" });
    } catch (error) {
      console.error("Gabim gjatë krijimit të rezervimit:", error);
      alert("S' u krye rezervimi. Provo përsëri.");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- STILET (inline) ----------------
  const pageStyle = {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #a8dadc, #ffffff, #ff6b6b)", // kaltër i lehtë → bardhë → kuq i lehtë
    fontFamily:
      "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    padding: "24px",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "560px",
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(8px)",
    borderRadius: "20px",
    boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
    padding: "28px",
  };

  const titleStyle = {
    margin: 0,
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#111827",
    letterSpacing: "0.5px",
  };

  const subtitleStyle = {
    textAlign: "center",
    marginTop: "4px",
    marginBottom: "22px",
    fontSize: "28px",
  };

  const formGrid = {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "14px",
  };

  const labelStyle = {
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "#0f172a",
    marginBottom: "6px",
    display: "block",
  };

  const fieldBase = {
    width: "100%",
    height: "44px",
    borderRadius: "12px",
    border: "1px solid rgba(15,23,42,0.08)",
    background: "rgba(255,255,255,0.9)",
    boxShadow: "0 1px 0 rgba(0,0,0,0.02) inset",
    padding: "0 14px",
    fontSize: "1rem",
    outline: "none",
    transition: "box-shadow .2s, border-color .2s, transform .05s",
  };

  const selectStyle = { ...fieldBase, appearance: "none", cursor: "pointer" };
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
    height: "48px",
    border: "none",
    borderRadius: "12px",
    fontWeight: 800,
    fontSize: "1rem",
    letterSpacing: "0.3px",
    cursor: "pointer",
    color: "#0f172a",
    background: "linear-gradient(135deg, #3a86ff, #a8dadc)",
    transition: "transform .05s, box-shadow .2s, opacity .2s",
    marginTop: "8px",
  };

  const onBtnOver = (e) => {
    e.currentTarget.style.boxShadow = "0 10px 22px rgba(58,134,255,0.35)";
    e.currentTarget.style.transform = "translateY(-1px)";
  };
  const onBtnOut = (e) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  const rowStyle = { display: "grid", gap: "6px" };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Krijo Rezervim</h2>
        <div style={subtitleStyle}>💈</div>

        <form onSubmit={handleSubmit} style={formGrid}>
          <div style={rowStyle}>
            <label style={labelStyle}>Klienti</label>
            <select
              name="klientId"
              value={formData.klientId}
              onChange={handleChange}
              required
              style={selectStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            >
              <option value="">Zgjedh klientin</option>
              {klientet.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.emri} ({k.email})
                </option>
              ))}
            </select>
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Berberi</label>
            <select
              name="berberId"
              value={formData.berberId}
              onChange={handleChange}
              required
              style={selectStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            >
              <option value="">Zgjedh berberin</option>
              {berberet.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.emri} — {b.specializimi}
                </option>
              ))}
            </select>
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Data & Ora</label>
            <input
              type="datetime-local"
              name="dataRezervimit"
              value={formData.dataRezervimit}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>

          <button
            type="submit"
            style={btnStyle}
            onMouseOver={onBtnOver}
            onMouseOut={onBtnOut}
            disabled={loading}
          >
            {loading ? "Duke rezervuar..." : "Rezervo"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RezervimiForm;
