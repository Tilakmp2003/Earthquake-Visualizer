import React, { useState } from "react";

const Header = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Small delay to show the loading state before reload
    setTimeout(() => {
      window.location.reload();
    }, 300);
  };

  return (
    <header>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "1.75rem", lineHeight: 1 }}>🌍</span>
        <h1>Earthquake Visualizer</h1>
      </div>
      <button onClick={handleRefresh} disabled={isRefreshing}>
        <span
          style={{
            display: "inline-block",
            animation: isRefreshing ? "spin 1s linear infinite" : "none",
          }}
        >
          🔄
        </span>
        <span className="button-text">
          {isRefreshing ? "Refreshing..." : "Refresh Data"}
        </span>
      </button>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
};

export default Header;
