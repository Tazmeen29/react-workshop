import React from "react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        textAlign: "center",
        flexDirection: "column",
      }}
    >
      <div className="pnf-title">
        <h1 style={{ fontSize: "6rem", marginBottom: "1rem" }}>404</h1>
        <h2 style={{ marginBottom: "2rem" }}>Oops...! Page Not Found</h2>
      </div>

      <Link to="/">
        <button
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Back to Home
        </button>
      </Link>
    </div>
  );
}

export default PageNotFound;
