import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "@/pages/Dashboard";
import Clients from "@/pages/Clients";
import Contacts from "@/pages/Contacts";
import Relances from "@/pages/Relances";
import Login from "@/pages/Login";
import { CRMProvider } from "@/contexts/CRMContext";
import PrivateRoute from "@/components/PrivateRoute";

function App() {
  return (
    <CRMProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<Login />} />

          {/* <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/relances" element={<Relances />} /> */}

          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/clients" element={<PrivateRoute><Clients /></PrivateRoute>} />
          <Route path="/contacts" element={<PrivateRoute><Contacts /></PrivateRoute>} />
          <Route path="/relances" element={<PrivateRoute><Relances /></PrivateRoute>} />
        </Routes>
      </Router>
    </CRMProvider>
  );
}

export default App;
