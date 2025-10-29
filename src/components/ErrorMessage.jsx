import React from "react";

const ErrorMessage = ({ error }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background circles */}
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          top: "10%",
          right: "10%",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          bottom: "20%",
          left: "15%",
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />

      {/* Main error card */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          padding: "48px 64px",
          borderRadius: "24px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          textAlign: "center",
          zIndex: 10,
          maxWidth: "500px",
          animation: "fadeInScale 0.5s ease-out",
        }}
      >
        {/* Error icon */}
        <div
          style={{
            fontSize: "5rem",
            marginBottom: "20px",
            animation: "shake 0.5s ease-in-out",
          }}
        >
          ⚠️
        </div>

        {/* Error title */}
        <h2
          style={{
            margin: "0 0 16px 0",
            fontSize: "1.8rem",
            color: "#1e293b",
            fontWeight: "800",
            letterSpacing: "-0.5px",
          }}
        >
          Oops! Something Went Wrong
        </h2>

        {/* Error message */}
        <p
          style={{
            margin: "0 0 24px 0",
            fontSize: "1rem",
            color: "#64748b",
            lineHeight: "1.6",
          }}
        >
          We couldn't load the earthquake data. This might be due to a network
          issue or the USGS API being temporarily unavailable.
        </p>

        {/* Technical error details */}
        <div
          style={{
            background: "#fef2f2",
            border: "2px solid #fecaca",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "24px",
            textAlign: "left",
          }}
        >
          <p
            style={{
              margin: "0 0 8px 0",
              fontSize: "0.85rem",
              fontWeight: "600",
              color: "#991b1b",
            }}
          >
            Error Details:
          </p>
          <p
            style={{
              margin: 0,
              fontSize: "0.85rem",
              color: "#dc2626",
              fontFamily: "monospace",
              wordBreak: "break-word",
            }}
          >
            {error}
          </p>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: "12px 28px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
            }}
          >
            🔄 Try Again
          </button>

          <button
            onClick={() => window.history.back()}
            style={{
              padding: "12px 28px",
              background: "white",
              color: "#667eea",
              border: "2px solid #667eea",
              borderRadius: "12px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#f8fafc";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "white";
              e.target.style.transform = "translateY(0)";
            }}
          >
            ← Go Back
          </button>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeInScale {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-30px); }
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
          }
        `}
      </style>
    </div>
  );
};

export default ErrorMessage;

