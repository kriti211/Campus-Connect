// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null); // clear user data
    navigate("/"); // go back to home page
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "linear-gradient(90deg, #004aad, #007bff)",
        color: "white",
        fontFamily: "Poppins, sans-serif",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
      }}
    >
      {/* Left side - Brand */}
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "white",
          fontSize: "1.6rem",
          fontWeight: "700",
        }}
      >
        Campus Connect
      </Link>

      {/* Right side - Links */}
      <div>
        {!user ? (
          <>
            <Link
              to="/register"
              style={{
                color: "white",
                textDecoration: "none",
                marginRight: "20px",
                fontWeight: "500",
              }}
            >
              Register
            </Link>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              Login
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/registered"
              style={{
                color: "white",
                textDecoration: "none",
                marginRight: "20px",
                fontWeight: "500",
              }}
            >
              Registered People
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "white",
                color: "#004aad",
                border: "none",
                padding: "8px 16px",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = "#e6e6e6")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "white")
              }
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
