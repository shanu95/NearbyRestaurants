import React, { useCallback, useRef, useMemo } from 'react';
import {
    View,
    StyleSheet,
    ActivityIndicator,
    Text,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MapView, { PROVIDER_DEFAULT } from 'react-native-maps';
import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import LocationHeader from '../components/LocationHeader';
import SearchBar from '../components/SearchBar';
import FilterPills from '../components/FilterPills';
import RestaurantCard from '../components/RestaurantCard';
import MapPin from '../components/MapPin';
import SortToggle from '../components/SortToggle';
import { Restaurant, FilterCategory, SortMode } from '../types/restaurant';

import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import {
    setLoadingLocation,
    setLocationError,
    setUserLocation,
    loadRestaurants,
    setSearchQuery,
    setActiveFilter,
    setSortMode,
} from '../store/restaurantSlice';
import Geolocation from '@react-native-community/geolocation';
import { requestLocationPermission, showPermissionDeniedAlert } from '../utils/permissions';

const ExploreScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const bottomSheetRef = useRef<BottomSheet>(null);
    const mapRef = useRef<MapView>(null);
    const dispatch = useDispatch<AppDispatch>();

    const {
        userLocation,
        locationError,
        isLoadingLocation,
        filteredRestaurants,
        sortMode,
        activeFilter,
        searchQuery,
    } = useSelector((state: RootState) => state.restaurant);

    const fetchUserLocation = useCallback(async () => {
        dispatch(setLoadingLocation(true));

        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
            dispatch(
                setLocationError(
                    'Location permission denied. Please enable location services in your device settings to continue.',
                ),
            );
            showPermissionDeniedAlert();
            return;
        }

        Geolocation.getCurrentPosition(
            position => {
                const userCoords = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                dispatch(setUserLocation(userCoords));
                dispatch(loadRestaurants(userCoords));
            },
            error => {
                console.warn('Geolocation error:', error);

                let errorMessage =
                    'Failed to get your location. Please ensure location services are turned on.';
                if (error.code === 2) {
                    errorMessage =
                        'Location provider is disabled. Please turn on GPS/Location in your device settings.';
                } else if (error.code === 3) {
                    errorMessage =
                        'Location request timed out. Please check your signal and try again.';
                }

                dispatch(setLocationError(errorMessage));
                showPermissionDeniedAlert();
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 5000,
            },
        );
    }, [dispatch]);

    React.useEffect(() => {
        fetchUserLocation();
    }, [fetchUserLocation]);

    const { height: SCREEN_HEIGHT } = Dimensions.get('window');

    const snapPoints = useMemo(
        () => [260, SCREEN_HEIGHT - 210, SCREEN_HEIGHT - insets.top],
        [SCREEN_HEIGHT, insets.top],
    );

    const handlePinPress = useCallback(
        (restaurant: Restaurant) => {
            bottomSheetRef.current?.snapToIndex(1);

            if (mapRef.current && restaurant.coordinates) {
                mapRef.current.animateToRegion({
                    latitude: restaurant.coordinates.latitude,
                    longitude: restaurant.coordinates.longitude,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                }, 1000);
            }
        },
        [],
    );

    const handleRecenterMap = useCallback(() => {
        if (userLocation && mapRef.current) {
            mapRef.current.animateToRegion(
                {
                    latitude: userLocation.latitude,
                    longitude: userLocation.longitude,
                    latitudeDelta: 0.015,
                    longitudeDelta: 0.015,
                },
                1000,
            );
        }
    }, [userLocation]);

    const handleSearchQueryChange = useCallback((text: string) => {
        dispatch(setSearchQuery(text));
    }, [dispatch]);

    const handleFilterChange = useCallback((filter: FilterCategory) => {
        dispatch(setActiveFilter(filter));
    }, [dispatch]);

    const handleSortChange = useCallback((mode: SortMode) => {
        dispatch(setSortMode(mode));
    }, [dispatch]);

    const renderRestaurantItem = useCallback(
        ({ item }: { item: Restaurant }) => <RestaurantCard restaurant={item} />,
        [],
    );

    const keyExtractor = useCallback((item: Restaurant) => item.id, []);

    const initialRegion = useMemo(
        () => ({
            latitude: userLocation?.latitude ?? 25.1412,
            longitude: userLocation?.longitude ?? 55.1853,
            latitudeDelta: 0.015,
            longitudeDelta: 0.015,
        }),
        [userLocation?.latitude, userLocation?.longitude],
    );

    React.useEffect(() => {
        if (userLocation && mapRef.current) {
            mapRef.current.animateToRegion(
                {
                    latitude: userLocation.latitude,
                    longitude: userLocation.longitude,
                    latitudeDelta: 0.015,
                    longitudeDelta: 0.015,
                },
                1000,
            );
        }
    }, [userLocation]);

    if (isLoadingLocation) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#7C3AED" />
                <Text style={styles.loadingText}>Detecting your location...</Text>
            </View>
        );
    }

    if (locationError) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorTitle}>Location Required</Text>
                <Text style={styles.errorText}>{locationError}</Text>
                <Text
                    style={styles.retryButton}
                    onPress={fetchUserLocation}
                >
                    Try Again
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.mapContainer}>
                <MapView
                    ref={mapRef}
                    style={styles.map}
                    provider={PROVIDER_DEFAULT}
                    initialRegion={initialRegion}
                    showsUserLocation={true}
                    showsMyLocationButton={false}
                    showsCompass={false}
                    userInterfaceStyle="light"
                >
                    {filteredRestaurants.map(restaurant => (
                        <MapPin
                            key={restaurant.id}
                            restaurant={restaurant}
                            onPress={handlePinPress}
                        />
                    ))}
                </MapView>
            </View>

            <View style={[styles.headerSection, { paddingTop: insets.top }]}>
                <LocationHeader isLoading={isLoadingLocation} onOfferPress={handlePinPress} />
                <SearchBar
                    value={searchQuery}
                    onChangeText={handleSearchQueryChange}
                    onSubmitEditing={() => bottomSheetRef.current?.snapToIndex(1)}
                />
                <FilterPills
                    activeFilter={activeFilter}
                    onFilterChange={handleFilterChange}
                />
            </View>

            <TouchableOpacity
                style={styles.recenterButton}
                onPress={handleRecenterMap}
                activeOpacity={0.8}
            >
                <Icon name="my-location" size={24} color="#7C3AED" />
            </TouchableOpacity>

            <BottomSheet
                ref={bottomSheetRef}
                index={0}
                snapPoints={snapPoints}
                backgroundStyle={styles.bottomSheetBackground}
                handleIndicatorStyle={styles.bottomSheetHandle}
                enablePanDownToClose={false}
            >
                <SortToggle
                    sortMode={sortMode}
                    onSortChange={handleSortChange}
                    resultCount={filteredRestaurants.length}
                />

                <BottomSheetFlatList
                    data={filteredRestaurants}
                    renderItem={renderRestaurantItem}
                    keyExtractor={keyExtractor}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No restaurants found</Text>
                            <Text style={styles.emptySubtext}>
                                Try adjusting your filters or search query
                            </Text>
                        </View>
                    }
                />
            </BottomSheet>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    headerSection: {
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    mapContainer: {
        ...StyleSheet.absoluteFillObject,
    },
    recenterButton: {
        position: 'absolute',
        bottom: 276,
        right: 16,
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
    },
    map: {
        width: '100%',
        height: '100%',
    },
    bottomSheetBackground: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 10,
    },
    bottomSheetHandle: {
        backgroundColor: '#DDD',
        width: 40,
        height: 4,
        borderRadius: 2,
    },
    listContent: {
        paddingBottom: 100,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
        paddingHorizontal: 32,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1A2E',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
        backgroundColor: '#FFFFFF',
    },
    errorTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1A1A2E',
        marginBottom: 12,
    },
    errorText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    retryButton: {
        backgroundColor: '#7C3AED',
        color: '#FFFFFF',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 25,
        fontSize: 16,
        fontWeight: '600',
        overflow: 'hidden',
    },
});

export default ExploreScreen;
