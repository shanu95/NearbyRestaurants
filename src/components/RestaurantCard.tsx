import React, { memo } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Linking,
    Platform,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Restaurant } from '../types/restaurant';
import { formatDistance } from '../utils/distance';

interface RestaurantCardProps {
    restaurant: Restaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
    const handleDirections = () => {
        const { latitude, longitude } = restaurant.coordinates;
        const label = encodeURIComponent(restaurant.name);

        const url = Platform.select({
            ios: `maps:?daddr=${latitude},${longitude}&q=${label}`,
            android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`,
        });

        if (url) {
            Linking.openURL(url).catch(err =>
                console.warn('Failed to open maps:', err),
            );
        }
    };

    const handleMenu = () => {
        Alert.alert(
            `${restaurant.name} Menu`,
            '1. Signature Steak - $40\n2. Truffle Pasta - $25\n3. Caesar Salad - $15\n4. Tiramisu - $10',
            [{ text: 'Close', style: 'cancel' }]
        );
    };

    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: restaurant.imageUrl }}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>

            <View style={styles.infoContainer}>
                <View style={styles.nameRow}>
                    <Text style={styles.name} numberOfLines={1}>
                        {restaurant.name}
                    </Text>
                    {restaurant.discount ? (
                        <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>{restaurant.discount}</Text>
                        </View>
                    ) : restaurant.distance !== undefined ? (
                        <Text style={styles.distanceText}>
                            {formatDistance(restaurant.distance)}
                        </Text>
                    ) : null}
                </View>

                <View style={styles.detailsRow}>
                    <Icon name="star" size={16} color="#FFA500" />
                    <Text style={styles.rating}>{restaurant.rating}</Text>
                    <Text style={styles.separator}>|</Text>
                    <Text style={styles.address} numberOfLines={1}>
                        {restaurant.address}
                    </Text>
                </View>

                <View style={styles.actionsRow}>
                    <TouchableOpacity
                        style={styles.directionButton}
                        onPress={handleDirections}
                        activeOpacity={0.7}>
                        <Icon name="near-me" size={16} color="#7C3AED" />
                        <Text style={styles.directionButtonText}>Direction</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.menuButton}
                        onPress={handleMenu}
                        activeOpacity={0.7}>
                        <Icon name="restaurant-menu" size={16} color="#FFFFFF" />
                        <Text style={styles.menuButtonText}>Menu</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        overflow: 'hidden',
    },
    imageContainer: {
        position: 'relative',
    },
    image: {
        width: '100%',
        height: 180,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    discountBadge: {
        backgroundColor: '#7C3AED',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        marginLeft: 8,
    },
    discountText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '500',
    },
    infoContainer: {
        padding: 14,
    },
    nameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A2E',
        flex: 1,
    },
    distanceText: {
        fontSize: 13,
        color: '#7C3AED',
        fontWeight: '600',
        marginLeft: 8,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    rating: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A1A2E',
        marginLeft: 4,
    },
    separator: {
        fontSize: 13,
        color: '#999',
        marginHorizontal: 8,
    },
    address: {
        fontSize: 13,
        color: '#666',
        flex: 1,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    directionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#7C3AED',
        backgroundColor: '#F8F4FF',
        gap: 8,
    },
    directionButtonText: {
        color: '#7C3AED',
        fontSize: 14,
        fontWeight: '600',
    },
    menuButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 25,
        backgroundColor: '#7C3AED',
        gap: 8,
    },
    menuButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default memo(RestaurantCard);
