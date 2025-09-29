// import React, { useEffect, useState } from "react";
// import api from "../services/api";

// const DashboardBerber = () => {
//   const [rezervimet, setRezervimet] = useState([]);
//   const berberId = localStorage.getItem("berberId");

//   useEffect(() => {
//     const fetchRezervimet = async () => {
//       try {
//         const res = await api.get("/Rezervimet");
//         const filtered = res.data.filter((r) => r.berberId === parseInt(berberId));
//         setRezervimet(filtered);
//       } catch (error) {
//         console.error("Gabim gjatë marrjes së rezervimeve:", error);
//       }
//     };

//     if (berberId) {
//       fetchRezervimet();
//     }
//   }, [berberId]);

//   if (!berberId) {
//     return <p>Ju lutemi kyçuni si berber për të parë rezervimet.</p>;
//   }

//   return (
//     <div>
//       <h2>Rezervimet e Mia</h2>
//       {rezervimet.length === 0 ? (
//         <p>Nuk ka rezervime për këtë berber.</p>
//       ) : (
//         <ul>
//           {rezervimet.map((r) => (
//             <li key={r.id}>
//               Klient: {r.klienti.emri} | Email: {r.klienti.email}<br />
//               Data: {new Date(r.dataRezervimit).toLocaleString()}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default DashboardBerber;
