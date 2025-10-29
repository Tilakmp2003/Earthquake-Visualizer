import React from "react";

const LoadingSpinner = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
          left: "10%",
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
          right: "15%",
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />

      {/* Main loading card */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          padding: "48px 64px",
          borderRadius: "24px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          textAlign: "center",
          zIndex: 10,
          animation: "fadeInScale 0.5s ease-out",
        }}
      >
        {/* Spinner */}
        <div
          style={{
            width: "80px",
            height: "80px",
            border: "6px solid #e0e7ff",
            borderTop: "6px solid #667eea",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto",
          }}
        />

        {/* Loading text */}
        <p
          style={{
            marginTop: "24px",
            fontSize: "1.3rem",
            color: "#1e293b",
            fontWeight: "700",
            letterSpacing: "-0.3px",
          }}
        >
          Loading Earthquake Data
        </p>
        <p
          style={{
            marginTop: "8px",
            fontSize: "0.95rem",
            color: "#64748b",
            fontWeight: "500",
          }}
        >
          Fetching real-time seismic activity...
        </p>

        {/* Animated dots */}
        <div style={{ marginTop: "16px", display: "flex", gap: "8px", justifyContent: "center" }}>
          <div
            style={{
              width: "10px",
              height: "10px",
              background: "#667eea",
              borderRadius: "50%",
              animation: "bounce 1.4s ease-in-out infinite",
            }}
          />
          <div
            style={{
              width: "10px",
              height: "10px",
              background: "#667eea",
              borderRadius: "50%",
              animation: "bounce 1.4s ease-in-out 0.2s infinite",
            }}
          />
          <div
            style={{
              width: "10px",
              height: "10px",
              background: "#667eea",
              borderRadius: "50%",
              animation: "bounce 1.4s ease-in-out 0.4s infinite",
            }}
          />
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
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
          @keyframes bounce {
            0%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-12px); }
          }
        `}
      </style>
    </div>
  );
};

export default LoadingSpinner;

