## Submission Details

- **Candidate ID:** `Naukri1025`
- **Live Application Link:** [Earthquake Visualizer](https://earthquake-visualizers.vercel.app/)
- **AI Pairing Link:** `No AI pairing or chat conversation was used for this project.`

---

# 🌍 Earthquake Visualizer

An interactive web application that visualizes real-time earthquake data from around the world, designed for geography students and seismic pattern analysis.

## 📋 Project Overview

This application was built as part of a take-home challenge to demonstrate the ability to interpret user needs and translate them into a functional, user-friendly web application. The target user is **Casey**, a geography student who wants to visualize recent earthquake activity to understand seismic patterns.

## ✨ Key Features

### Core Functionality

- **Real-time Data Visualization**: Fetches and displays earthquake data from the USGS Earthquake API
- **Interactive Map**: Built with Leaflet and React-Leaflet for smooth, responsive map interactions
- **Color-Coded Markers**: Earthquakes are color-coded by magnitude:
  - 🔴 **Red**: High magnitude (≥ 5.0)
  - 🟠 **Orange**: Medium magnitude (2.5 - 4.9)
  - 🟢 **Green**: Low magnitude (< 2.5)
- **Detailed Popups**: Click any marker to see location, magnitude, and timestamp

### Advanced Features

- **Interactive Filters**: Toggle visibility of high, medium, and low magnitude earthquakes
- **Marker Clustering**: Automatically groups nearby markers to prevent clutter and improve UX
- **Live Statistics**: Real-time count of earthquakes by magnitude category
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Graceful error messages with helpful recovery instructions
- **Loading States**: Professional loading spinner while fetching data
- **Refresh Functionality**: One-click data refresh button

## 🛠️ Technology Stack

- **Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Mapping Library**: Leaflet 1.9.4 with React-Leaflet 5.0.0
- **Clustering**: React-Leaflet-Cluster
- **Data Source**: USGS Earthquake API
- **Styling**: CSS with inline styles for component-specific styling

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd earthquake-visualizer
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
earthquake-visualizer/
├── src/
│   ├── api/
│   │   └── earthquakeApi.js       # API integration
│   ├── components/
│   │   ├── EarthquakeMap.jsx      # Main map component with clustering
│   │   ├── FilterPanel.jsx        # Interactive filter controls
│   │   ├── StatsPanel.jsx         # Live statistics display
│   │   ├── Legend.jsx             # Magnitude legend
│   │   ├── Header.jsx             # App header with refresh button
│   │   ├── LoadingSpinner.jsx     # Loading state component
│   │   └── ErrorMessage.jsx       # Error handling component
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Application styles
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Application entry point
├── public/                        # Static assets
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🎯 Design Decisions

### Why Marker Clustering?

The West Coast of North America and other seismically active regions often have overlapping markers. Clustering improves UX by grouping nearby earthquakes and allowing users to zoom in for details.

### Why CircleMarkers instead of Default Markers?

CircleMarkers are easier to customize with colors and sizes, making the magnitude visualization more intuitive and visually appealing.

### Why useMemo for Filtering?

The filter logic uses `useMemo` to optimize performance by only recalculating filtered earthquakes when the data or filter state changes, preventing unnecessary re-renders.

### Why Fixed Positioning for Panels?

The stats panel, filter panel, and legend use fixed positioning to remain visible while users pan and zoom the map, ensuring constant access to controls and information.

## 🌟 Standout Features

1. **Interactive Filtering**: Users can toggle earthquake categories on/off in real-time
2. **Live Statistics**: Dynamic count updates as filters change
3. **Marker Clustering**: Solves the UX problem of overlapping markers
4. **Professional Error Handling**: Clear, helpful error messages with recovery suggestions
5. **Polished UI**: Clean design with proper spacing, shadows, and visual hierarchy
6. **Performance Optimization**: Uses React best practices (useMemo, proper state management)

## 📊 Data Source

This application uses the [USGS Earthquake API](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) which provides:

- Real-time earthquake data
- GeoJSON format for easy mapping
- Comprehensive metadata (magnitude, location, time, depth, etc.)
- No authentication required

## 🔮 Future Enhancements

- Time range filtering (last hour, day, week, month)
- Depth visualization
- Earthquake magnitude scale information
- Export data to CSV
- Share specific earthquake details
- Historical data comparison
- Heatmap view option

## 👤 User Persona

**Name**: Casey
**Occupation**: Geography Student
**Need**: Visualize recent earthquake activity around the world to understand seismic patterns

This application addresses Casey's needs by providing:

- Clear visual representation of earthquake locations
- Magnitude-based color coding for pattern recognition
- Interactive filtering to focus on specific magnitude ranges
- Detailed information for each earthquake
- Clean, uncluttered interface with marker clustering

## 📝 License

This project was created as part of a coding challenge.

## 🙏 Acknowledgments

- USGS for providing the earthquake data API
- Leaflet and React-Leaflet communities for excellent mapping libraries
- OpenStreetMap contributors for map tiles
