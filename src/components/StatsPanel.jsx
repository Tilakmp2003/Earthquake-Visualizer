import React, { useState } from "react";
import "./Panels.css";

const StatsPanel = ({ earthquakes }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const highCount = earthquakes.filter((eq) => eq.properties.mag >= 5.0).length;
  const mediumCount = earthquakes.filter(
    (eq) => eq.properties.mag >= 2.5 && eq.properties.mag < 5.0
  ).length;
  const lowCount = earthquakes.filter((eq) => eq.properties.mag < 2.5).length;

  const StatItem = ({ color, label, count, bgColor }) => (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 16px",
        background: bgColor,
        borderRadius: "8px",
        marginBottom: "10px",
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "default",
        border: "1px solid rgba(0, 0, 0, 0.04)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#ffffff";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = bgColor;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "0.875rem",
          color: "#4a5568",
          fontWeight: "500",
        }}
      >
        <span style={{ color, fontSize: "1.25rem", lineHeight: 1 }}>●</span>
        {label}
      </span>
      <strong
        style={{
          fontSize: "1.125rem",
          color,
          fontWeight: "600",
        }}
      >
        {count}
      </strong>
    </div>
  );

  return (
    <div className="stats-panel">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: isExpanded ? "20px" : "0",
          gap: "12px",
        }}
      >
        <h4
          style={{
            margin: 0,
            fontSize: "1rem",
            fontWeight: "600",
            color: "#1a202c",
            letterSpacing: "-0.3px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flex: "1 1 auto",
            minWidth: 0,
          }}
        >
          <span style={{ fontSize: "1.2rem" }}>📊</span>
          Live Statistics
        </h4>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="collapse-button"
          style={{
            background: "transparent",
            border: "none",
            fontSize: "1.2rem",
            cursor: "pointer",
            padding: "6px 10px",
            lineHeight: 1,
            transition: "transform 0.2s ease",
            transform: isExpanded ? "rotate(0deg)" : "rotate(180deg)",
            color: "#4a5568",
            borderRadius: "6px",
            flexShrink: 0,
          }}
          aria-label={
            isExpanded ? "Collapse Live Statistics" : "Expand Live Statistics"
          }
          aria-expanded={isExpanded}
        >
          ▼
        </button>
      </div>

      <div
        style={{
          maxHeight: isExpanded ? "500px" : "0",
          overflow: "hidden",
          transition:
            "max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease",
          opacity: isExpanded ? 1 : 0,
        }}
      >
        <StatItem
          color="#ef4444"
          label="High"
          count={highCount}
          bgColor="rgba(239, 68, 68, 0.08)"
        />

        <StatItem
          color="#f59e0b"
          label="Medium"
          count={mediumCount}
          bgColor="rgba(245, 158, 11, 0.08)"
        />

        <StatItem
          color="#10b981"
          label="Low"
          count={lowCount}
          bgColor="rgba(16, 185, 129, 0.08)"
        />

        <div
          style={{
            borderTop: "1px solid #e2e8f0",
            marginTop: "12px",
            paddingTop: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 18px",
              background: "#1a202c",
              borderRadius: "8px",
              color: "white",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
            }}
          >
            <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>
              Total Events
            </span>
            <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>
              {earthquakes.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
