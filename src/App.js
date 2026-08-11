import { BrowserRouter,  Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/seafarer/Dashboard";
import VerifierDashboard from "./pages/verifier/Dashboard";
import AdminDashboard from "./pages/admin/Dashboard";
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/verifier-dashboard" element={<VerifierDashboard/>} />
      <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
      </Routes>
      </BrowserRouter>
  );
}

export default App;