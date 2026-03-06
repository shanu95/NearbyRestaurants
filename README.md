# Nearby Restaurants

A React Native app that finds and displays restaurants near your current location. Built with bare React Native (no Expo), supporting both Android and iOS.

## What it does

The app detects your GPS location on launch and shows nearby restaurants on an interactive map. You can browse through the list in a draggable bottom sheet, filter by category, sort by distance or rating, and search for specific places. Tapping a restaurant card gives you directions via native maps or shows the menu.

### Key features

- **Live location detection** — automatically picks up your coordinates and scatters restaurants around you
- **Interactive map** — custom styled pins showing each restaurant's rating and name
- **Draggable bottom sheet** — swipe up to browse the full list, swipe down to see the map
- **Search with suggestions** — type to filter restaurants with a Google Maps-style autocomplete dropdown
- **Category filters** — quickly narrow down by All, Cuisines, Caffe, Restaurants, or Offers
- **Sort toggle** — switch between sorting by distance (nearest first) or rating (highest first)
- **Restaurant cards** — each card shows the image, name, rating, address, discount badge, and distance
- **Direction & Menu buttons** — opens native maps for navigation or shows a sample menu
- **Recenter button** — tap to snap back to your current location after scrolling the map
- **Top Offer banner** — header dynamically shows the best deal nearby; tap it to focus on that restaurant

## Screenshots

<p align="center">
  <img src="screenshots/home.jpg" width="200" alt="Home screen with map and restaurant list" />
  <img src="screenshots/filter_cuisines.jpg" width="200" alt="Filtering by Cuisines category" />
  <img src="screenshots/filter_restaurants.jpg" width="200" alt="Filtering by Restaurants category" />
  <img src="screenshots/restaurant_card.jpg" width="200" alt="Restaurant card with rating and distance" />
  <img src="screenshots/menu_dialog.jpg" width="200" alt="Menu dialog for a restaurant" />
  <img src="screenshots/search.jpg" width="200" alt="Searching nearby restaurants" />
</p>

## Tech stack

- **React Native** (bare workflow, no Expo)
- **TypeScript** for type safety
- **Redux Toolkit** for state management
- **react-native-maps** for the interactive map
- **@gorhom/bottom-sheet** for the draggable bottom sheet
- **react-native-gesture-handler** + **react-native-reanimated** for smooth gestures
- **@react-native-community/geolocation** for GPS location
- **react-native-vector-icons** for Material Design icons

## Project structure

```
src/
├── components/
│   ├── FilterPills.tsx       # Horizontal scrollable category filters
│   ├── LocationHeader.tsx    # Top header with offer info
│   ├── MapPin.tsx            # Custom map marker component
│   ├── RestaurantCard.tsx    # Restaurant info card with actions
│   ├── SearchBar.tsx         # Search input with autocomplete
│   └── SortToggle.tsx        # Distance/Rating sort switch
├── data/
│   └── mockRestaurants.ts    # Sample restaurant data
├── screens/
│   └── ExploreScreen.tsx     # Main app screen
├── store/
│   ├── index.ts              # Redux store setup
│   └── restaurantSlice.ts    # Restaurant state and reducers
├── types/
│   └── restaurant.ts         # TypeScript interfaces
└── utils/
    ├── distance.ts           # Haversine distance calculation
    └── permissions.ts        # Location permission handling
```

## Getting started

### Prerequisites

- Node.js 18+
- React Native CLI
- Xcode (for iOS) or Android Studio (for Android)
- CocoaPods (for iOS)

### Installation

```bash
# Clone the repo
git clone https://github.com/shanu95/NearbyRestaurants.git
cd NearbyRestaurants

# Install dependencies
npm install

# Install iOS pods
cd ios && pod install && cd ..
```

### Running the app

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Android setup note

Make sure you have a Google Maps API key configured. Location permissions are handled automatically — the app will prompt you on first launch.

## How it works

1. On launch, the app requests location permission and fetches your GPS coordinates
2. Mock restaurant data is loaded and positioned around your actual location using coordinate offsets
3. Distances are calculated in real-time using the Haversine formula
4. The map shows custom pins for each restaurant with their rating
5. The bottom sheet lists all restaurants as scrollable cards
6. Filtering, sorting, and searching all update both the map pins and the list in sync through Redux

## Performance considerations

- Presentational components are wrapped with `React.memo` to avoid unnecessary re-renders
- Event handlers use `useCallback` to maintain reference stability
- Derived values use `useMemo` to prevent recalculation on every render
- Map markers use `tracksViewChanges={false}` to reduce GPU load
- The bottom sheet and map use absolute positioning to minimize layout recalculations
