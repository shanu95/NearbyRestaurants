import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Restaurant, Coordinates, SortMode, FilterCategory } from '../types/restaurant';
import { mockRestaurants } from '../data/mockRestaurants';
import { calculateDistance } from '../utils/distance';

interface RestaurantState {
    userLocation: Coordinates | null;
    locationError: string | null;
    isLoadingLocation: boolean;
    restaurants: Restaurant[];
    filteredRestaurants: Restaurant[];
    sortMode: SortMode;
    activeFilter: FilterCategory;
    searchQuery: string;
}

const initialState: RestaurantState = {
    userLocation: null,
    locationError: null,
    isLoadingLocation: true,
    restaurants: [],
    filteredRestaurants: [],
    sortMode: 'distance',
    activeFilter: 'All',
    searchQuery: '',
};

const applyFiltersAndSort = (state: RestaurantState) => {
    let result = [...state.restaurants];

    if (state.searchQuery.trim()) {
        const query = state.searchQuery.toLowerCase();
        result = result.filter(
            r =>
                r.name.toLowerCase().includes(query) ||
                r.cuisine.toLowerCase().includes(query) ||
                r.address.toLowerCase().includes(query)
        );
    }

    if (state.activeFilter !== 'All') {
        if (state.activeFilter === 'Offers') {
            result = result.filter(r => r.discount !== null);
        } else {
            result = result.filter(r => {
                const category = state.activeFilter.toLowerCase();
                const cuisineMatches = r.cuisine.toLowerCase().includes(category);
                if (state.activeFilter === 'Restaurants') return !r.cuisine.toLowerCase().includes('cafe');
                if (state.activeFilter === 'Caffe') return r.cuisine.toLowerCase().includes('cafe');

                return cuisineMatches;
            });
        }
    }

    result.sort((a, b) => {
        if (state.sortMode === 'distance') {
            return (a.distance ?? 0) - (b.distance ?? 0);
        }
        return b.rating - a.rating;
    });

    state.filteredRestaurants = result;
};

const restaurantSlice = createSlice({
    name: 'restaurant',
    initialState,
    reducers: {
        setLoadingLocation(state, action: PayloadAction<boolean>) {
            state.isLoadingLocation = action.payload;
        },
        setLocationError(state, action: PayloadAction<string>) {
            state.locationError = action.payload;
            state.isLoadingLocation = false;
        },
        setUserLocation(state, action: PayloadAction<Coordinates>) {
            state.userLocation = action.payload;
            state.isLoadingLocation = false;
            state.locationError = null;
        },
        loadRestaurants(state, action: PayloadAction<Coordinates>) {
            const userCoords = action.payload;
            const baseLat = 25.1412;
            const baseLng = 55.1853;

            const latOffset = userCoords.latitude - baseLat;
            const lngOffset = userCoords.longitude - baseLng;

            const restaurantsWithDistance = mockRestaurants.map((restaurant, index) => {
                const spreadLat = (Math.sin(index * 12.9898) * 43758.5453 % 1) * 0.015;
                const spreadLng = (Math.cos(index * 78.233) * 43758.5453 % 1) * 0.015;

                const shiftedCoords = {
                    latitude: restaurant.coordinates.latitude + latOffset + spreadLat,
                    longitude: restaurant.coordinates.longitude + lngOffset + spreadLng,
                };
                return {
                    ...restaurant,
                    coordinates: shiftedCoords,
                    distance: calculateDistance(userCoords, shiftedCoords),
                };
            });
            state.restaurants = restaurantsWithDistance;
            applyFiltersAndSort(state);
        },
        setSearchQuery(state, action: PayloadAction<string>) {
            state.searchQuery = action.payload;
            applyFiltersAndSort(state);
        },
        setActiveFilter(state, action: PayloadAction<FilterCategory>) {
            state.activeFilter = action.payload;
            applyFiltersAndSort(state);
        },
        setSortMode(state, action: PayloadAction<SortMode>) {
            state.sortMode = action.payload;
            applyFiltersAndSort(state);
        }
    }
});

export const {
    setLoadingLocation,
    setLocationError,
    setUserLocation,
    loadRestaurants,
    setSearchQuery,
    setActiveFilter,
    setSortMode
} = restaurantSlice.actions;

export default restaurantSlice.reducer;
