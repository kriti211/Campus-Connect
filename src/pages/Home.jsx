// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home({ user }) {
  return (
    <div
      className="home-container"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(135deg, #c2e9fb 0%, #a1c4fd 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          borderRadius: "20px",
          padding: "40px",
          maxWidth: "600px",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            color: "#004aad",
            marginBottom: "15px",
            fontWeight: "700",
          }}
        >
          Welcome to{" "}
          <span style={{ color: "#007bff" }}>Campus Connect</span>
        </h1>

        <p
          style={{
            fontSize: "1.2rem",
            color: "#333",
            marginBottom: "30px",
            lineHeight: "1.6",
          }}
        >
          A digital bridge between <strong>students</strong> and{" "}
          <strong>alumni</strong> — share experiences, explore opportunities,
          and build meaningful connections.
        </p>

        {!user ? (
          <div>
            <Link
              to="/register"
              style={{
                backgroundColor: "#004aad",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                marginRight: "15px",
                textDecoration: "none",
                fontWeight: "500",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = "#00358c")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "#004aad")
              }
            >
              Register
            </Link>
            <Link
              to="/login"
              style={{
                backgroundColor: "#007bff",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "500",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = "#0060cc")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "#007bff")
              }
            >
              Login
            </Link>
          </div>
        ) : (
          <div>
            <Link
              to="/registered"
              style={{
                backgroundColor: "#007bff",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "500",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = "#005fcc")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "#007bff")
              }
            >
              Registered People
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
