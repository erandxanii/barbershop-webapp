import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import KlientiRegister from "./components/KlientiRegister";
import KlientiLogin from "./components/KlientiLogin";
import BerberetPage from "./components/BerberetPage";
import RezervimPage from "./components/RezervimPage";
// import BerberLogin from "./components/BerberLogin";
import DashboardBerber from "./components/DashboardBerber";
import AdminDashboard from "./components/AdminDashboard";
import BerberiLogin from './components/BerberiLogin';
import BerberiDashboard from './components/BerberiDashboard';
import KlientiDashboard from './components/KlientiDashboard';
import './styles/main.css';
import Navigation from "./components/Navigation"; // ose drejtimi përkatës


function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        
        <Routes>
        <Route path="/" element={<Navigation />} />
          <Route path="/register" element={<KlientiRegister />} />
          <Route path="/login" element={<KlientiLogin />} />
          <Route path="/berberet" element={<BerberetPage />} />
          <Route path="/rezervim" element={<RezervimPage />} />
          {/* <Route path="/berber-login" element={<BerberLogin />} /> */}
          <Route path="/dashboard-berber" element={<DashboardBerber />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/berberilogin" element={<BerberiLogin />} />
          <Route path="/berberi-dashboard" element={<BerberiDashboard />} />
          <Route path="/klientidashboard" element={<KlientiDashboard />} />
          <Route path="/klientidashboard" element={<KlientiDashboard />} />
          {/* Shtojmë të tjera më vonë: Berberët, Rezervimet, Dashboard-et */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
