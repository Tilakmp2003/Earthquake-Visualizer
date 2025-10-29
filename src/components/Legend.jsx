import React from "react";
import "./Panels.css";

const Legend = () => {
  const LegendItem = ({ color, label, range }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "8px",
        padding: "10px 12px",
        borderRadius: "6px",
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${color}05`;
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "#ffffff";
        e.currentTarget.style.borderColor = "#e2e8f0";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <span style={{ color, fontSize: "1.25rem", lineHeight: 1 }}>●</span>
      <div>
        <div
          style={{ fontSize: "0.875rem", fontWeight: "500", color: "#1a202c" }}
        >
          {label}
        </div>
        <div
          style={{ fontSize: "0.75rem", color: "#718096", fontWeight: "400" }}
        >
          {range}
        </div>
      </div>
    </div>
  );

  return (
    <div className="legend-panel">
      <h4
        style={{
          margin: "0 0 16px 0",
          fontSize: "1rem",
          fontWeight: "600",
          color: "#1a202c",
          letterSpacing: "-0.3px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ fontSize: "1.2rem" }}>📍</span>
        Magnitude Legend
      </h4>

      <LegendItem color="#ef4444" label="High" range="≥ 5.0" />
      <LegendItem color="#f59e0b" label="Medium" range="2.5 - 4.9" />
      <LegendItem color="#10b981" label="Low" range="< 2.5" />
    </div>
  );
};

export default Legend;
