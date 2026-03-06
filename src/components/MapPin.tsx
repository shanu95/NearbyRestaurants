import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Restaurant } from '../types/restaurant';

interface MapPinProps {
    restaurant: Restaurant;
    onPress?: (restaurant: Restaurant) => void;
}

const MapPin: React.FC<MapPinProps> = ({ restaurant, onPress }) => {
    return (
        <Marker
            coordinate={restaurant.coordinates}
            onPress={() => onPress?.(restaurant)}
            tracksViewChanges={false}
        >
            <View style={styles.container}>
                <View style={styles.pinBody}>
                    <View style={styles.iconCircle}>
                        <Icon name="star" size={12} color="#FFFFFF" />
                    </View>
                    <View style={styles.textColumn}>
                        <Text style={styles.rating}>{restaurant.rating}</Text>
                        <Text style={styles.name} numberOfLines={1}>
                            {restaurant.name}
                        </Text>
                    </View>
                </View>
                <View style={styles.pinTail} />
            </View>
        </Marker>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    pinBody: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
        maxWidth: 130,
        gap: 8,
    },
    iconCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#7C3AED',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textColumn: {
        flexDirection: 'column',
    },
    rating: {
        fontSize: 14,
        fontWeight: '800',
        color: '#1A1A2E',
    },
    name: {
        fontSize: 10,
        fontWeight: '500',
        color: '#888',
        marginTop: 1,
    },
    pinTail: {
        width: 0,
        height: 0,
        borderLeftWidth: 8,
        borderRightWidth: 8,
        borderTopWidth: 10,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#FFFFFF',
        marginTop: -1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
});

export default memo(MapPin);
