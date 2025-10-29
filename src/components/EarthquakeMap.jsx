import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Component to reposition zoom control
const ZoomControlRepositioner = () => {
  const map = useMap();

  useEffect(() => {
    // Wait for map to be ready
    const timer = setTimeout(() => {
      try {
        // Remove default zoom control if it exists
        const zoomControls = document.querySelectorAll(".leaflet-control-zoom");
        zoomControls.forEach((control) => {
          if (
            control.parentElement?.classList.contains("leaflet-top") &&
            control.parentElement?.classList.contains("leaflet-left")
          ) {
            control.remove();
          }
        });

        // Add zoom control to bottom-right if not already there
        const bottomRightZoom = document.querySelector(
          ".leaflet-bottom.leaflet-right .leaflet-control-zoom"
        );
        if (!bottomRightZoom) {
          L.control.zoom({ position: "bottomright" }).addTo(map);
        }
      } catch (error) {
        console.error("Error repositioning zoom control:", error);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [map]);

  return null;
};

// Function to determine color based on magnitude
const getColor = (magnitude) => {
  if (magnitude >= 5.0) return "#ff0000"; // Red for high
  if (magnitude >= 2.5) return "#ff8c00"; // Orange for medium
  return "#00ff00"; // Green for low
};

// Function to determine radius based on magnitude
const getRadius = (magnitude) => {
  if (magnitude >= 5.0) return 14;
  if (magnitude >= 2.5) return 9;
  return 6;
};

const EarthquakeMap = ({ earthquakes }) => {
  // Define max bounds to prevent vertical over-scrolling beyond poles
  // Latitude bounds: -85 to 85 (prevents scrolling beyond poles)
  // Longitude: -180 to 180 (full horizontal range, will wrap with worldCopyJump)
  const maxBounds = [
    [-85, -180], // Southwest coordinates
    [85, 180], // Northeast coordinates
  ];

  return (
    <MapContainer
      center={[0, 0]}
      zoom={2}
      minZoom={2}
      maxZoom={18}
      style={{
        height: "calc(100vh - 70px)",
        width: "100vw",
        marginTop: "70px",
      }}
      maxBounds={maxBounds}
      maxBoundsViscosity={1.0}
      zoomControl={true}
      scrollWheelZoom={true}
      doubleClickZoom={true}
      touchZoom={true}
      dragging={true}
      zoomAnimation={true}
      zoomAnimationThreshold={4}
      fadeAnimation={true}
      markerZoomAnimation={true}
      inertia={true}
      inertiaDeceleration={3000}
      inertiaMaxSpeed={1500}
      easeLinearity={0.2}
      worldCopyJump={true}
      wheelPxPerZoomLevel={60}
      wheelDebounceTime={40}
    >
      <ZoomControlRepositioner />
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        noWrap={false}
        bounds={[
          [-85.05112878, -180],
          [85.05112878, 180],
        ]}
        minZoom={2}
        maxZoom={18}
      />
      <MarkerClusterGroup
        chunkedLoading
        maxClusterRadius={60}
        spiderfyOnMaxZoom={true}
        showCoverageOnHover={false}
        iconCreateFunction={(cluster) => {
          const count = cluster.getChildCount();
          let clusterClass = "marker-cluster-small";

          if (count >= 10) {
            clusterClass = "marker-cluster-medium";
          }
          if (count >= 25) {
            clusterClass = "marker-cluster-large";
          }

          return L.divIcon({
            html: `<div><span>${count}</span></div>`,
            className: `marker-cluster ${clusterClass}`,
            iconSize: L.point(50, 50),
          });
        }}
      >
        {earthquakes.map((eq) => {
          const magnitude = eq.properties.mag;
          return (
            <CircleMarker
              key={eq.id}
              center={[eq.geometry.coordinates[1], eq.geometry.coordinates[0]]}
              radius={getRadius(magnitude)}
              pathOptions={{
                fillColor: getColor(magnitude),
                color: "#000",
                weight: 1,
                opacity: 1,
                fillOpacity: 0.7,
              }}
            >
              <Popup className="earthquake-popup" maxWidth={300}>
                <div
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    padding: "8px 4px",
                  }}
                >
                  {/* Location */}
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: "600",
                      color: "#1a1a1a",
                      marginBottom: "12px",
                      lineHeight: "1.4",
                    }}
                  >
                    📍 {eq.properties.place}
                  </div>

                  {/* Magnitude Badge */}
                  <div
                    style={{
                      display: "inline-block",
                      backgroundColor: getColor(magnitude),
                      color: "white",
                      padding: "4px 12px",
                      borderRadius: "12px",
                      fontSize: "13px",
                      fontWeight: "600",
                      marginBottom: "10px",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                  >
                    M {magnitude.toFixed(1)}
                  </div>

                  {/* Details Grid */}
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#4a5568",
                      lineHeight: "1.6",
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gap: "6px",
                        marginTop: "8px",
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: "500", color: "#2d3748" }}>
                          🕐 Time:
                        </span>{" "}
                        {new Date(eq.properties.time).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>

                      {eq.geometry.coordinates[2] && (
                        <div>
                          <span style={{ fontWeight: "500", color: "#2d3748" }}>
                            📏 Depth:
                          </span>{" "}
                          {eq.geometry.coordinates[2].toFixed(1)} km
                        </div>
                      )}

                      {eq.properties.tsunami === 1 && (
                        <div
                          style={{
                            backgroundColor: "#fff3cd",
                            color: "#856404",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            fontSize: "12px",
                            fontWeight: "500",
                            marginTop: "4px",
                          }}
                        >
                          ⚠️ Tsunami Warning
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Link to details */}
                  {eq.properties.url && (
                    <a
                      href={eq.properties.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        marginTop: "10px",
                        color: "#3182ce",
                        fontSize: "12px",
                        textDecoration: "none",
                        fontWeight: "500",
                      }}
                    >
                      View Details →
                    </a>
                  )}
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MarkerClusterGroup>
    </MapContainer>
  );
};

export default EarthquakeMap;
