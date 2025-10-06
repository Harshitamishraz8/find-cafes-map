# Cafe Finder Map

An interactive web application to discover nearby cafes with an integrated map interface. Click on any cafe name to view its location on the map with smooth animations.

## Features

- Interactive map powered by Leaflet and OpenStreetMap
- Real-time user location detection
- Sidebar listing of nearby cafes
- Click-to-navigate functionality with smooth map animations
- Responsive design for mobile and desktop
- Custom markers for user location and cafe locations

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Leaflet** - Interactive map library
- **Zustand** - State management
- **OpenStreetMap** - Map tiles

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 16 or higher)
- npm (comes with Node.js)

## Setup Instructions

### 1. Clone or Download the Project

```bash
git clone https://github.com/Harshitamishraz8/find-cafes-map.git
cd find-cafes-map
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including React, Leaflet, and Zustand.

### 3. Run the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173/` (or another port if 5173 is busy).

### 4. Open in Browser

Navigate to the URL shown in your terminal (typically `http://localhost:5173/`). The app will:
- Request your location permission (optional but recommended)
- Display a list of nearby cafes in the sidebar
- Show an interactive map with cafe markers

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build in `dist/` folder
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Usage

1. **Grant Location Permission**: When prompted, allow the app to access your location for a personalized experience
2. **Browse Cafes**: View the list of cafes in the left sidebar
3. **Select a Cafe**: Click on any cafe name to zoom to its location on the map
4. **View Details**: Click on map markers to see cafe names and addresses

## Project Structure

```
find-cafes-map/
├── public/
│   └── cafes.json          # Cafe data (name, coordinates, address)
├── src/
│   ├── App.jsx             # Main application component
│   ├── MapView.jsx         # Leaflet map integration
│   ├── CafeList.jsx        # Sidebar cafe list component
│   ├── store.js            # Zustand state management
│   ├── index.css           # Global styles
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

## Customization

### Adding More Cafes

Edit `public/cafes.json` to add or modify cafe locations:

```json
[
  {
    "name": "Your Cafe Name",
    "lat": 28.6139,
    "lng": 77.2090,
    "address": "Cafe Address"
  }
]
```

### Changing Default Location

In `src/MapView.jsx`, modify the fallback coordinates (line 35):

```javascript
map.setView([28.6139, 77.209], 13); // [latitude, longitude], zoom level
```

### Styling

Modify `src/index.css` to customize colors, fonts, and layout.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Note: Location services require HTTPS in production environments.

## Troubleshooting

**Map not loading?**
- Check your internet connection (map tiles load from OpenStreetMap)
- Ensure JavaScript is enabled in your browser

**Location not working?**
- Grant location permission when prompted
- Check that location services are enabled on your device
- The app will default to Delhi, India if location access is denied

## License

MIT
