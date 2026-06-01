import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Bills from "./pages/Bills";
import History from "./pages/History";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Khata from "./pages/Khata";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="*"
          element={
            isLoggedIn ? (
              <div className="flex flex-col md:flex-row">
                <Sidebar />

                <div className="flex-1 bg-gray-100 min-h-screen p-3 md:p-5">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />

                    <Route path="/products" element={<Products />} />

                    <Route path="/bills" element={<Bills />} />

                    <Route path="/history" element={<History />} />

                    <Route path="/khata" element={<Khata />} />

                    <Route path="/reports" element={<Reports />} />
                  </Routes>
                </div>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
