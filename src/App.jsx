import React, { useState, useEffect, useMemo } from "react";
import { fetchEarthquakes } from "./api/earthquakeApi";
import Header from "./components/Header";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import EarthquakeMap from "./components/EarthquakeMap";
import Legend from "./components/Legend";
import FilterPanel from "./components/FilterPanel";
import StatsPanel from "./components/StatsPanel";
import "./App.css";

const App = () => {
  const [earthquakes, setEarthquakes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    high: true,
    medium: true,
    low: true,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchEarthquakes();
        setEarthquakes(data);
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter earthquakes based on magnitude
  const filteredEarthquakes = useMemo(() => {
    return earthquakes.filter((eq) => {
      const mag = eq.properties.mag;
      if (mag >= 5.0 && filters.high) return true;
      if (mag >= 2.5 && mag < 5.0 && filters.medium) return true;
      if (mag < 2.5 && filters.low) return true;
      return false;
    });
  }, [earthquakes, filters]);

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  return (
    <div className="app-container">
      <Header />
      {isLoading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && (
        <>
          <StatsPanel earthquakes={filteredEarthquakes} />
          <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
          <EarthquakeMap earthquakes={filteredEarthquakes} />
          <Legend />
        </>
      )}
    </div>
  );
};

export default App;
