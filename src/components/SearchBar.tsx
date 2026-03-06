import React, { memo, useState, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text, Keyboard, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { mockRestaurants } from '../data/mockRestaurants';

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    onSubmitEditing?: () => void;
    placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
    value,
    onChangeText,
    onSubmitEditing,
    placeholder = 'Search for Location You Want to Get Offer',
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const suggestions = useMemo(() => {
        if (!value.trim()) return [];
        const query = value.toLowerCase();
        return mockRestaurants
            .filter(r => r.name.toLowerCase().includes(query) || r.cuisine.toLowerCase().includes(query))
            .slice(0, 5);
    }, [value]);

    const handleSelectSuggestion = (suggestionText: string) => {
        onChangeText(suggestionText);
        Keyboard.dismiss();
        setIsFocused(false);
        setTimeout(() => {
            if (onSubmitEditing) onSubmitEditing();
        }, 100);
    };

    return (
        <View style={styles.outerContainer}>
            <View style={styles.container}>
                <Icon name="search" size={22} color="#999" style={styles.searchIcon} />
                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#999"
                    returnKeyType="search"
                    autoCorrect={false}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onSubmitEditing={() => {
                        setIsFocused(false);
                        if (onSubmitEditing) onSubmitEditing();
                    }}
                />
                {value.length > 0 && (
                    <TouchableOpacity
                        onPress={() => onChangeText('')}
                        style={styles.clearButton}
                        activeOpacity={0.7}>
                        <Icon name="cancel" size={20} color="#999" />
                    </TouchableOpacity>
                )}
            </View>

            {isFocused && value.length > 0 && suggestions.length > 0 && (
                <View style={styles.suggestionsContainer}>
                    <ScrollView keyboardShouldPersistTaps="handled" style={styles.suggestionsScroll}>
                        {suggestions.map((item, index) => (
                            <TouchableOpacity
                                key={item.id}
                                style={[styles.suggestionItem, index < suggestions.length - 1 && styles.suggestionBorder]}
                                onPress={() => handleSelectSuggestion(item.name)}
                            >
                                <Icon name="history" size={18} color="#999" />
                                <Text style={styles.suggestionText} numberOfLines={1}>{item.name} <Text style={styles.suggestionSubtext}>• {item.cuisine}</Text></Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        zIndex: 100,
        marginHorizontal: 16,
        marginVertical: 12,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        paddingHorizontal: 16,
        height: 48,
        borderWidth: 1,
        borderColor: '#E8E8E8',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 2,
    },
    searchIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#1A1A2E',
        paddingVertical: 0,
    },
    clearButton: {
        padding: 4,
    },
    suggestionsContainer: {
        position: 'absolute',
        top: 54,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        zIndex: 1000,
    },
    suggestionsScroll: {
        maxHeight: 250,
    },
    suggestionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        gap: 12,
    },
    suggestionBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    suggestionText: {
        fontSize: 14,
        color: '#1A1A2E',
        flex: 1,
    },
    suggestionSubtext: {
        fontSize: 12,
        color: '#888',
    }
});

export default memo(SearchBar);
