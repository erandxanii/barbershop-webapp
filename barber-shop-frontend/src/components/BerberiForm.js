// import React, { useState, useEffect } from "react";
// import api from "../services/api";

// const BerberiForm = () => {
//   const [formData, setFormData] = useState({
//     emri: "",
//     numriTelefonit: "",
//     specializimi: "",
//   });

//   const [berberet, setBerberet] = useState([]);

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

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // ✅ Validim që emri të mos përsëritet
//     const ekziston = berberet.some((b) => b.emri.toLowerCase() === formData.emri.toLowerCase());
//     if (ekziston) {
//       alert("Ky berber ekziston tashmë!");
//       return;
//     }

//     try {
//       await api.post("/Berberet", formData);
//       alert("Berberi u shtua me sukses!");
//       setFormData({ emri: "", numriTelefonit: "", specializimi: "" });
//     } catch (error) {
//       console.error("Gabim gjatë shtimit të berberit:", error);
//       alert("Dështoi regjistrimi.");
//     }
//   };

//   return (
//     <div>
//       <h2>Shto Berber të Ri</h2>
//       <form onSubmit={handleSubmit}>
//         <label>Emri:</label><br />
//         <input
//           type="text"
//           name="emri"
//           value={formData.emri}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <label>Numri i Telefonit:</label><br />
//         <input
//           type="text"
//           name="numriTelefonit"
//           value={formData.numriTelefonit}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <label>Specializimi:</label><br />
//         <input
//           type="text"
//           name="specializimi"
//           value={formData.specializimi}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <button type="submit">Shto Berberin</button>
//       </form>
//     </div>
//   );
// };

// export default BerberiForm;
