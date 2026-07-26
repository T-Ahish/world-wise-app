# WorldWise

WorldWise is a React + Vite travel tracking application that lets users mark and visualize cities they've visited on an interactive world map. Built with modern React patterns, Context API state management, and Leaflet maps.

## 🚀 Project Overview

WorldWise is a single-page application where travelers can:

- log in with fake credentials to access the app
- browse visited cities and countries
- see an interactive map with markers for all visited cities
- click on the map to add new cities to their travel log
- record the date and notes for each city visit
- view city details and delete entries
- use browser geolocation to quickly find their current position

## ✨ Key Features

### Public Pages

- **Homepage** — Landing page with app introduction and call-to-action
- **Product** — Feature showcase and benefits
- **Pricing** — Pricing tiers (demo page)
- **Login** — Authentication gate with fake user credentials

### Travel Tracking (Protected)

- **Cities List** — View all visited cities with country flags, dates, and notes
- **Countries List** — See unique countries visited
- **Interactive Map** — Leaflet-powered world map showing all city markers
- **Add City Form** — Click anywhere on the map to add a city with:
  - Automatic city name via reverse geocoding
  - Country emoji flag
  - Visit date picker
  - Travel notes
  - Location coordinates

### Authentication

- Fake authentication system (no real backend required)
- Protected routes redirect unauthenticated users to login
- User profile display with logout functionality
- Demo credentials: `jack@example.com` / `qwerty`

## 🧩 Architecture

### Routing

`src/App.jsx` uses React Router with public and protected sections:

- `/` — Homepage
- `/product` — Product page
- `/pricing` — Pricing page
- `/login` — Login page
- `/app/*` — Protected routes (requires authentication)
  - `/app/cities` — Cities list
  - `/app/cities/:id` — City details
  - `/app/countries` — Countries list
  - `/app/form` — Add city form

### State Management

Context API with two providers:

- `src/contexts/CitiesContext.jsx` — manages cities data, loading, and API calls
  - Uses `useReducer` for predictable state updates
  - Handles fetch, create, and delete operations
  - Communicates with json-server backend
- `src/contexts/FakeAuthContext.jsx` — manages authentication state
  - Login/logout functionality
  - Protected route validation

### Custom Hooks

- `src/hooks/useGeolocation.js` — browser geolocation access with loading/error states
- `src/hooks/useUrlPosition.js` — extracts latitude/longitude from URL query params

### Maps & Geocoding

- **React Leaflet** — interactive map rendering
- **Leaflet** — map library
- **Reverse Geocoding API** — converts coordinates to city names and country codes

### Backend

- **json-server** — mock API at `http://localhost:8000`
- `data/cities.json` — JSON data file with city records

## 📁 Important Files

- `src/App.jsx` — main routing and provider setup
- `src/pages/Homepage.jsx` — landing page
- `src/pages/AppLayout.jsx` — main app layout
- `src/pages/Login.jsx` — login form
- `src/pages/ProtectedRoutes.jsx` — authentication wrapper
- `src/contexts/CitiesContext.jsx` — cities state and API logic
- `src/contexts/FakeAuthContext.jsx` — auth state and login logic
- `src/components/Map.jsx` — interactive Leaflet map
- `src/components/Form.jsx` — add city form with geocoding
- `src/components/CityList.jsx` — cities listing
- `src/components/CountryList.jsx` — countries listing
- `src/components/City.jsx` — city details page
- `src/hooks/useGeolocation.js` — browser geolocation hook
- `src/hooks/useUrlPosition.js` — URL query param parser
- `data/cities.json` — seed data for mock backend

## 🧪 Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

In a separate terminal, start the mock backend:

```bash
npm run server
```

The app will be available at the local Vite URL (typically `http://localhost:5173`).

**Demo Login:**

- Email: `jack@example.com`
- Password: `qwerty`

## 📦 Available Scripts

- `npm run dev` — start development server
- `npm run build` — build production assets
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint checks
- `npm run server` — start json-server at port 8000

## 🛠️ Tech Stack

- React 19
- Vite
- React Router v7
- Leaflet + React Leaflet
- React DatePicker
- json-server (mock API)
- ESLint

## 📋 Data Structure

Each city record includes:

```json
{
  "id": "unique-id",
  "cityName": "Paris",
  "country": "France",
  "emoji": "🇫🇷",
  "date": "2024-01-15",
  "notes": "Amazing Eiffel Tower views!",
  "position": {
    "lat": 48.8566,
    "lng": 2.3522
  }
}
```

## 💡 Notes

- The app uses a local json-server instance as the backend
- Reverse geocoding requires internet access
- Browser geolocation requires user permission
- Cities are fetched on app load from the json-server
- Map interactions (clicks) navigate to the form with coordinates in the URL

## 🚧 Recommended Improvements

- Add authentication with real backend (Firebase, JWT, etc.)
- Persist authentication state across sessions
- Add edit functionality for existing cities
- Implement search and filter for cities/countries
- Add more detailed city metadata (photos, ratings, etc.)
- Optimize map rendering for large numbers of cities

Enjoy tracking your travels with WorldWise! 🌍
