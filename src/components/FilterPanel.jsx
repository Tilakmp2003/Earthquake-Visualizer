import React, { useState } from "react";
import "./Panels.css";

const FilterPanel = ({ filters, onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const FilterCheckbox = ({ checked, onChange, color, label, range }) => (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 16px",
        marginBottom: "10px",
        cursor: "pointer",
        borderRadius: "8px",
        background: checked ? `${color}08` : "#ffffff",
        border: `1px solid ${checked ? color : "#e2e8f0"}`,
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      onMouseEnter={(e) => {
        if (!checked) {
          e.currentTarget.style.borderColor = color;
          e.currentTarget.style.background = `${color}05`;
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.06)";
        }
      }}
      onMouseLeave={(e) => {
        if (!checked) {
          e.currentTarget.style.borderColor = "#e2e8f0";
          e.currentTarget.style.background = "#ffffff";
          e.currentTarget.style.boxShadow = "none";
        }
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          style={{
            width: "18px",
            height: "18px",
            cursor: "pointer",
            accentColor: color,
          }}
          aria-label={`Filter ${label} magnitude earthquakes`}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ color, fontSize: "1.25rem", lineHeight: 1 }}>●</span>
          <div>
            <div
              style={{
                fontSize: "0.875rem",
                fontWeight: "500",
                color: "#1a202c",
              }}
            >
              {label}
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "#718096",
                fontWeight: "400",
              }}
            >
              {range}
            </div>
          </div>
        </div>
      </div>
    </label>
  );

  return (
    <div className="filter-panel">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: isExpanded ? "20px" : "0",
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
          }}
        >
          <span style={{ fontSize: "1.2rem" }}>🎛️</span>
          Filter Earthquakes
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
          }}
          aria-label={
            isExpanded
              ? "Collapse Filter Earthquakes"
              : "Expand Filter Earthquakes"
          }
          aria-expanded={isExpanded}
        >
          ▼
        </button>
      </div>

      <div
        style={{
          maxHeight: isExpanded ? "400px" : "0",
          overflow: "hidden",
          transition:
            "max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease",
          opacity: isExpanded ? 1 : 0,
        }}
      >
        <FilterCheckbox
          checked={filters.high}
          onChange={(e) => onFilterChange("high", e.target.checked)}
          color="#ef4444"
          label="High"
          range="≥ 5.0"
        />

        <FilterCheckbox
          checked={filters.medium}
          onChange={(e) => onFilterChange("medium", e.target.checked)}
          color="#f59e0b"
          label="Medium"
          range="2.5 - 4.9"
        />

        <FilterCheckbox
          checked={filters.low}
          onChange={(e) => onFilterChange("low", e.target.checked)}
          color="#10b981"
          label="Low"
          range="< 2.5"
        />
      </div>
    </div>
  );
};

export default FilterPanel;
