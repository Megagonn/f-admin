import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminDashboard from "./components/pages/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import Logout from "./components/Logout";
import "./styles/app.css";

const App = () => {
  const [financeBudget, setFinanceBudget] = useState("");
  const [adminId, setAdminId] = useState("");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AdminLogin
              setAdminId={setAdminId}
              adminId={adminId}
            />
          }
        />
        <Route
          path="/dashboard"
          element={
            <AdminDashboard
              financeBudget={financeBudget}
              setFinanceBudget={setFinanceBudget}
              adminId={adminId}
            />
          }
        />
        <Route
          path="/logout"
          element={
            <Logout
              setAdminId={setAdminId}
              setFinanceBudget={setFinanceBudget}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
