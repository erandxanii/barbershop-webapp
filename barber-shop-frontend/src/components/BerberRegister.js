// import React, { useState } from "react";
// import api from "../services/api";
// import { useNavigate } from "react-router-dom";

// const BerberRegister = () => {
//   const [formData, setFormData] = useState({
//     emri: "",
//     password: "",
//     specializimi: "",
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (formData.password.length < 6) {
//       alert("Fjalëkalimi duhet të jetë të paktën 6 karaktere.");
//       return;
//     }

//     try {
//       await api.post("/Berberet", formData);
//       alert("Regjistrimi i berberit u krye me sukses!");
//       navigate("/berber-login");
//     } catch (error) {
//       alert(error.response?.data || "Gabim gjatë regjistrimit.");
//     }
//   };

//   return (
//     <div>
//       <h2>Regjistrohu si Berber</h2>
//       <form onSubmit={handleSubmit}>
//         <label>Emri:</label>
//         <input type="text" name="emri" onChange={handleChange} required /><br />
//         <label>Fjalëkalimi:</label>
//         <input type="password" name="password" onChange={handleChange} required /><br />
//         <label>Specializimi:</label>
//         <input type="text" name="specializimi" onChange={handleChange} required /><br /><br />
//         <button type="submit">Regjistrohu</button>
//       </form>
//     </div>
//   );
// };

// export default BerberRegister;
