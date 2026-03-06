import React, { memo } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { FilterCategory } from '../types/restaurant';

interface FilterPillsProps {
    activeFilter: FilterCategory;
    onFilterChange: (filter: FilterCategory) => void;
}

interface FilterItem {
    key: FilterCategory;
    label: string;
    icon: string;
}

const FILTERS: FilterItem[] = [
    { key: 'All', label: 'All', icon: '' },
    { key: 'Cuisines', label: 'Cuisines', icon: 'room-service' },
    { key: 'Caffe', label: 'Caffe', icon: 'local-cafe' },
    { key: 'Restaurants', label: 'Restaurants', icon: 'restaurant' },
    { key: 'Offers', label: 'Offers', icon: 'emoji-events' },
];

const FilterPills: React.FC<FilterPillsProps> = ({
    activeFilter,
    onFilterChange,
}) => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {FILTERS.map(filter => {
                    const isActive = activeFilter === filter.key;
                    return (
                        <TouchableOpacity
                            key={filter.key}
                            style={[
                                styles.pill,
                                isActive && styles.activePill
                            ]}
                            onPress={() => onFilterChange(filter.key)}
                            activeOpacity={0.7}>
                            {filter.icon !== '' && (
                                <Icon
                                    name={filter.icon}
                                    size={18}
                                    color={isActive ? '#7C3AED' : '#666'}
                                />
                            )}
                            <Text style={[styles.label, isActive && styles.activeLabel]}>
                                {filter.key}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 12,
        marginTop: 4,
    },
    scrollContent: {
        paddingHorizontal: 16,
        gap: 10,
    },
    pill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E8E8E8',
        gap: 6,
    },
    activePill: {
        borderColor: '#7C3AED',
        backgroundColor: '#F8F4FF',
    },
    label: {
        fontSize: 13,
        fontWeight: '500',
        color: '#666',
    },
    activeLabel: {
        color: '#7C3AED',
        fontWeight: '600',
    },
});

export default memo(FilterPills);
