import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SortMode } from '../types/restaurant';

interface SortToggleProps {
    sortMode: SortMode;
    onSortChange: (mode: SortMode) => void;
    resultCount: number;
}

const SortToggle: React.FC<SortToggleProps> = ({
    sortMode,
    onSortChange,
    resultCount,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.resultCount}>
                {resultCount} {resultCount === 1 ? 'Restaurant' : 'Restaurants'} Found
            </Text>

            <View style={styles.toggleContainer}>
                <TouchableOpacity
                    style={[
                        styles.toggleButton,
                        sortMode === 'distance' && styles.activeToggle,
                    ]}
                    onPress={() => onSortChange('distance')}
                    activeOpacity={0.7}>
                    <Icon
                        name="near-me"
                        size={14}
                        color={sortMode === 'distance' ? '#FFFFFF' : '#7C3AED'}
                    />
                    <Text
                        style={[
                            styles.toggleText,
                            sortMode === 'distance' && styles.activeToggleText,
                        ]}>
                        Distance
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.toggleButton,
                        sortMode === 'rating' && styles.activeToggle,
                    ]}
                    onPress={() => onSortChange('rating')}
                    activeOpacity={0.7}>
                    <Icon
                        name="star"
                        size={14}
                        color={sortMode === 'rating' ? '#FFFFFF' : '#7C3AED'}
                    />
                    <Text
                        style={[
                            styles.toggleText,
                            sortMode === 'rating' && styles.activeToggleText,
                        ]}>
                        Rating
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    resultCount: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#F0E6FF',
        borderRadius: 20,
        padding: 3,
    },
    toggleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 18,
        gap: 4,
    },
    activeToggle: {
        backgroundColor: '#7C3AED',
    },
    toggleText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#7C3AED',
    },
    activeToggleText: {
        color: '#FFFFFF',
    },
});

export default memo(SortToggle);
