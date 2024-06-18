// src/components/Logout.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear the token from localStorage
    localStorage.removeItem("id");

    // Redirect to login page
    navigate("/");
  }, [navigate]);

  return null;
};

export default Logout;
