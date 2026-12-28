import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Home";
import LoginSignup from "./LoginSignup";
import CitizenDashboard from "./CitizenDashboard";
import AdminDashboard from "./AdminDashboard";
import WorkerDashboard from "./WorkerDashboard";

import { LanguageProvider } from "./LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/register" element={<LoginSignup />} />
          <Route path="/citizen" element={<CitizenDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/worker" element={<WorkerDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;