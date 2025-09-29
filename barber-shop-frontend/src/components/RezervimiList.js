// import React, { useEffect, useState } from "react";
// import api from "../services/api";

// const RezervimiList = () => {
//   const [rezervimet, setRezervimet] = useState([]);

//   useEffect(() => {
//     const fetchRezervimet = async () => {
//       try {
//         const response = await api.get("/Rezervimet");
//         setRezervimet(response.data);
//       } catch (error) {
//         console.error("Gabim gjatë marrjes së rezervimeve:", error);
//       }
//     };

//     fetchRezervimet();
//   }, []);

//   return (
//     <div>
//       <h2>Rezervimet Aktive</h2>
//       {rezervimet.length === 0 ? (
//         <p>Asnjë rezervim i regjistruar.</p>
//       ) : (
//         <ul>
//           {rezervimet.map((r) => (
//             <li key={r.id}>
//               <strong>Klient:</strong> {r.klienti?.emri} —{" "}
//               <strong>Berber:</strong> {r.berberi?.emri} —{" "}
//               <strong>Data:</strong>{" "}
//               {new Date(r.dataRezervimit).toLocaleString()}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default RezervimiList;
import React, { useEffect, useState } from "react";
import api from "../services/api";

const RezervimiList = () => {
  const [rezervimet, setRezervimet] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRezervimet = async () => {
      try {
        const response = await api.get("/Rezervimet");
        setRezervimet(response.data);
      } catch (error) {
        console.error("Gabim gjatë marrjes së rezervimeve:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRezervimet();
  }, []);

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

  const list = { display: "grid", gap: 14, maxHeight: 480, overflowY: "auto" };

  const item = {
    background: "rgba(255,255,255,0.85)",
    border: "1px solid rgba(15,23,42,0.08)",
    borderRadius: 16,
    padding: 16,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Rezervimet Aktive</h2>
        <div style={subtitleStyle}>📅</div>

        {loading ? (
          <div style={{ textAlign: "center", opacity: 0.75 }}>Duke ngarkuar…</div>
        ) : rezervimet.length === 0 ? (
          <div style={{ textAlign: "center", opacity: 0.8 }}>
            Asnjë rezervim i regjistruar.
          </div>
        ) : (
          <div style={list}>
            {rezervimet.map((r) => (
              <div key={r.id} style={item}>
                <p>
                  <strong>Klient:</strong> {r.klienti?.emri}
                </p>
                <p>
                  <strong>Berber:</strong> {r.berberi?.emri}
                </p>
                <p>
                  <strong>Data:</strong>{" "}
                  {new Date(r.dataRezervimit).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RezervimiList;
