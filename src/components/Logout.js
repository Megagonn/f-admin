// src/components/Logout.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = ({setAdminId, setFinanceBudget}) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear the token from localStorage
    localStorage.removeItem("adminId");
    setAdminId("");
    setFinanceBudget("");

    // Redirect to login page
    navigate("/");
  }, [navigate, setAdminId, setFinanceBudget]);

  return null;
};

export default Logout;
