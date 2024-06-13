import React, { useState, useEffect } from "react";
import { Logo } from "./Navbar";
import axios from "axios";
import LoginImg from "../assets/images/login-img.png";
import Button from "./Button";
import Spinner from "./Spinner";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "https://9jadelivery.com/femaletechMobile/public/api/adminLogin",
        {
          email,
          password,
        }
      );

      const { id } = response.data;

      if (response.status === 200 && response.data.id) {
        localStorage.setItem("id", JSON.stringify(id));
        navigate("/dashboard");
      } else {
        setError(response.data.message || "Login failed. Please try again.");
        setLoading(false);
      }
    } catch (err) {
      setError("Server Request Error");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 3000);
      return () => clearTimeout(timer); // Cleanup the timer on component unmount
    }
  }, [error]);

  return (
    <div
      style={{ display: "flex", height: "100vh" }}
      className="admin-login-page"
    >
      <Logo />
      <div>
        <img src={LoginImg} alt="LoginImg" />
      </div>
      <div>
        <h2
          style={{
            marginBottom: "3rem",
            fontWeight: "800",
            fontSize: "2.2rem",
          }}
        >
          Sign-In
        </h2>
        <form onSubmit={handleLogin}>
          <div className="email">
            <label>Username or Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <label>Password</label>
              <h5
                style={{
                  textDecoration: "underline",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                Forgot password
              </h5>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p style={{ marginTop: "1rem" }}>{error}</p>}
          <Button
            text={loading ? <Spinner /> : "Sign in"}
            className="btn2Style"
            style={{ textTransform: "none" }}
            disabled={loading}
          />
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
