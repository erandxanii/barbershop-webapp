// import React, { useState, useEffect } from "react";
// import api from "../services/api";

// const AdminDashboard = () => {
//   const [berberet, setBerberet] = useState([]);
//   const [formData, setFormData] = useState({ emri: "", specializimi: "", password: "" });
//   const [editMode, setEditMode] = useState(false);
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchBerberet();
//   }, []);

//   const fetchBerberet = async () => {
//     try {
//       const res = await api.get("/Berberet");
//       setBerberet(res.data);
//     } catch (error) {
//       console.error("Gabim gjatë marrjes së berberëve:", error);
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     // ✅ Validim bazë për të gjitha fushat
//     if (!formData.emri || !formData.specializimi || !formData.password) {
//       alert("Ju lutemi plotësoni të gjitha fushat.");
//       return;
//     }
  
//     console.log("FormData që po dërgohet:", formData);
  
//     try {
//       if (editMode) {
//         await api.put(`/Berberet/${editId}`, { id: editId, ...formData });

//         alert("Berberi u përditësua me sukses!");
//         setEditMode(false);
//         setEditId(null);
//       } else {
//         const res = await api.post("/Berberet", formData);
//         console.log("Përgjigjja nga serveri:", res.data);
//         alert("Berberi u shtua me sukses!");
//       }
  
//       // Reseto fushat dhe rifresko berberët
//       setFormData({ emri: "", specializimi: "", password: "" });
//       fetchBerberet();
//     } catch (error) {
//       console.error("Gabim gjatë shtimit ose përditësimit:", error);
  
//       // 🔍 Nëse ka errora nga serveri, shfaq mesazhin e tyre
//       if (error.response && error.response.data && error.response.data.errors) {
//         const errorMessages = Object.values(error.response.data.errors)
//           .flat()
//           .join("\n");
//         alert("Gabim gjatë shtimit:\n" + errorMessages);
//       } else {
//         alert("Gabim gjatë shtimit ose përditësimit të berberit.");
//       }
//     }
//   };
  

//   const handleDelete = async (id) => {
//     if (window.confirm("A jeni i sigurt që doni të fshini këtë berber?")) {
//       try {
//         await api.delete(`/Berberet/${id}`);
//         alert("Berberi u fshi me sukses!");
//         fetchBerberet();
//       } catch (error) {
//         console.error("Gabim gjatë fshirjes së berberit:", error);
//         alert("Gabim gjatë fshirjes së berberit.");
//       }
//     }
//   };

//   const handleEdit = (berberi) => {
//     setFormData({
//       emri: berberi.emri,
//       specializimi: berberi.specializimi,
//       password: berberi.password,
//     });
//     setEditId(berberi.id);
//     setEditMode(true);
//   };

//   return (
//     <div>
//       <h2>Admin Dashboard</h2>
//       <form onSubmit={handleSubmit}>
//         <label>Emri:</label>
//         <input name="emri" value={formData.emri} onChange={handleChange} required /><br />
//         <label>Specializimi:</label>
//         <input name="specializimi" value={formData.specializimi} onChange={handleChange} required /><br />
//         <label>Password:</label>
//         <input name="password" value={formData.password} onChange={handleChange} required /><br /><br />
//         <button type="submit">{editMode ? "Përditëso Berberin" : "Shto Berber"}</button>
//       </form>

//       <h3>Lista e Berberëve</h3>
//       <ul>
//         {berberet.map((berber) => (
//           <li key={berber.id}>
//             {berber.emri} - {berber.specializimi}
//             <button onClick={() => handleEdit(berber)}>Edit</button>
//             <button onClick={() => handleDelete(berber.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default AdminDashboard;
import React, { useState, useEffect } from "react";
import api from "../services/api";

const AdminDashboard = () => {
  const [berberet, setBerberet] = useState([]);
  const [formData, setFormData] = useState({ emri: "", specializimi: "", password: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Reset i body: hiq background-image & margin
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
    fetchBerberet();
  }, []);

  const fetchBerberet = async () => {
    try {
      const res = await api.get("/Berberet");
      setBerberet(res.data || []);
    } catch (error) {
      console.error("Gabim gjatë marrjes së berberëve:", error);
      alert("S'po marrim listën e berberëve.");
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.emri || !formData.specializimi || !formData.password) {
      alert("Ju lutem plotësoni të gjitha fushat.");
      return;
    }

    try {
      setLoading(true);
      if (editMode) {
        await api.put(`/Berberet/${editId}`, { id: editId, ...formData });
        alert("Berberi u përditësua me sukses!");
        setEditMode(false);
        setEditId(null);
      } else {
        await api.post("/Berberet", formData);
        alert("Berberi u shtua me sukses!");
      }
      setFormData({ emri: "", specializimi: "", password: "" });
      fetchBerberet();
    } catch (error) {
      console.error("Gabim gjatë shtimit ose përditësimit:", error);
      if (error.response?.data?.errors) {
        const msg = Object.values(error.response.data.errors).flat().join("\n");
        alert("Gabim gjatë operacionit:\n" + msg);
      } else {
        alert("Gabim gjatë shtimit/përditësimit të berberit.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("A jeni i sigurt që doni të fshini këtë berber?")) return;
    try {
      await api.delete(`/Berberet/${id}`);
      alert("Berberi u fshi me sukses!");
      fetchBerberet();
    } catch (error) {
      console.error("Gabim gjatë fshirjes së berberit:", error);
      alert("Gabim gjatë fshirjes së berberit.");
    }
  };

  const handleEdit = (b) => {
    setFormData({
      emri: b.emri || "",
      specializimi: b.specializimi || "",
      // MOS para-populloni password-in në UI nëse në backend ruhet i hash-uar
      password: "",
    });
    setEditId(b.id);
    setEditMode(true);
  };

  // ---------------- STILET ----------------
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

  const wrapStyle = {
    width: "100%",
    maxWidth: 980,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24,
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(8px)",
    borderRadius: 20,
    boxShadow: "0 18px 40px rgba(0,0,0,0.20)",
    padding: 24,
  };

  const titleStyle = {
    margin: "0 0 10px 0",
    fontSize: "1.6rem",
    fontWeight: 800,
    color: "#111827",
    letterSpacing: ".3px",
    textAlign: "center",
  };

  const subtitleStyle = { textAlign: "center", marginBottom: 16, fontSize: 24 };

  const formGrid = { display: "grid", gap: 12 };
  const row = { display: "grid", gap: 6 };
  const label = {
    fontSize: ".95rem",
    fontWeight: 600,
    color: "#0f172a",
  };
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
  };
  const btnGhost = {
    ...btn,
    background: "transparent",
    border: "1px solid rgba(15,23,42,0.12)",
  };
  const onBtnOver = (e) => {
    e.currentTarget.style.boxShadow = "0 10px 22px rgba(58,134,255,0.35)";
    e.currentTarget.style.transform = "translateY(-1px)";
  };
  const onBtnOut = (e) => {
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  const listHeader = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 160px",
    gap: 12,
    fontWeight: 700,
    color: "#0f172a",
    marginBottom: 8,
  };

  const rowItem = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 160px",
    gap: 12,
    alignItems: "center",
    background: "rgba(255,255,255,0.75)",
    border: "1px solid rgba(15,23,42,0.08)",
    borderRadius: 14,
    padding: 12,
  };

  const actions = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
  };

  return (
    <div style={pageStyle}>
      <div style={wrapStyle}>
        {/* Card: Forma */}
        <div style={cardStyle}>
          <h2 style={titleStyle}>{editMode ? "Përditëso Berberin" : "Shto Berber"}</h2>
          <div style={subtitleStyle}>💈</div>

          <form onSubmit={handleSubmit} style={formGrid}>
            <div style={row}>
              <label style={label}>Emri</label>
              <input
                name="emri"
                value={formData.emri}
                onChange={handleChange}
                required
                style={field}
                onFocus={onFieldFocus}
                onBlur={onFieldBlur}
                placeholder="p.sh. Ardit Krasniqi"
              />
            </div>

            <div style={row}>
              <label style={label}>Specializimi</label>
              <input
                name="specializimi"
                value={formData.specializimi}
                onChange={handleChange}
                required
                style={field}
                onFocus={onFieldFocus}
                onBlur={onFieldBlur}
                placeholder="p.sh. Fade, Beard, Classic Cut"
              />
            </div>

            <div style={row}>
              <label style={label}>Password</label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                style={field}
                onFocus={onFieldFocus}
                onBlur={onFieldBlur}
                placeholder="Min. 6 karaktere"
                autoComplete="new-password"
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <button
                type="submit"
                style={btn}
                onMouseOver={onBtnOver}
                onMouseOut={onBtnOut}
                disabled={loading}
              >
                {loading ? "Duke ruajtur..." : editMode ? "Përditëso" : "Shto"}
              </button>

              {editMode && (
                <button
                  type="button"
                  style={btnGhost}
                  onMouseOver={onBtnOver}
                  onMouseOut={onBtnOut}
                  onClick={() => {
                    setEditMode(false);
                    setEditId(null);
                    setFormData({ emri: "", specializimi: "", password: "" });
                  }}
                >
                  Anulo
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Card: Lista e Berberëve */}
        <div style={cardStyle}>
          <h2 style={titleStyle}>Lista e Berberëve</h2>
          <div style={{ height: 8 }} />
          <div style={listHeader}>
            <div>Emri</div>
            <div>Specializimi</div>
            <div>Veprime</div>
          </div>

          <div style={{ display: "grid", gap: 10, maxHeight: 420, overflowY: "auto" }}>
            {berberet.length === 0 ? (
              <div style={{ opacity: 0.7 }}>S'ka berberë të regjistruar.</div>
            ) : (
              berberet.map((b) => (
                <div key={b.id} style={rowItem}>
                  <div>{b.emri}</div>
                  <div>{b.specializimi}</div>
                  <div style={actions}>
                    <button
                      style={btn}
                      onMouseOver={onBtnOver}
                      onMouseOut={onBtnOut}
                      onClick={() => handleEdit(b)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...btn, background: "linear-gradient(135deg, #ff6b6b, #ffc9c9)" }}
                      onMouseOver={onBtnOver}
                      onMouseOut={onBtnOut}
                      onClick={() => handleDelete(b.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
