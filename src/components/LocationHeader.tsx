import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { Restaurant } from '../types/restaurant';

interface LocationHeaderProps {
    isLoading?: boolean;
    onBackPress?: () => void;
    onOfferPress?: (restaurant: Restaurant) => void;
}

const LocationHeader: React.FC<LocationHeaderProps> = ({
    isLoading = false,
    onBackPress,
    onOfferPress,
}) => {
    const restaurants = useSelector((state: RootState) => state.restaurant.filteredRestaurants);
    const topOffer = restaurants.find(r => r.discount !== null);

    const handlePress = () => {
        if (topOffer && onOfferPress) {
            onOfferPress(topOffer);
        }
    };
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={onBackPress}
                activeOpacity={0.7}>
                <Icon name="chevron-left" size={24} color="#1A1A2E" />
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.locationContainer}
                activeOpacity={topOffer ? 0.7 : 1}
                onPress={handlePress}
            >
                <View style={styles.locationIconWrapper}>
                    <Icon name="local-offer" size={16} color="#7C3AED" />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.label}>Top Offer Near You</Text>
                    <View style={styles.addressRow}>
                        <Text style={styles.address} numberOfLines={1}>
                            {isLoading ? 'Detecting location...' : (topOffer ? topOffer.name : 'No active offers found')}
                        </Text>
                        <Icon name="keyboard-arrow-down" size={18} color="#666" />
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
        elevation: 3,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    locationContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    locationIconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    label: {
        fontSize: 12,
        color: '#888',
        fontWeight: '500',
        marginBottom: 2,
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    address: {
        fontSize: 14,
        color: '#1A1A2E',
        fontWeight: '600',
    },
});

export default memo(LocationHeader);
