import { Platform, PermissionsAndroid, Alert, Linking } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export const requestLocationPermission = async (): Promise<boolean> => {
    try {
        if (Platform.OS === 'ios') {
            Geolocation.requestAuthorization(
                () => { },
                () => { },
            );
            return true;
        }

        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: 'Location Permission',
                    message:
                        'This app needs access to your location to show nearby restaurants.',
                    buttonNeutral: 'Ask Me Later',
                    buttonNegative: 'Cancel',
                    buttonPositive: 'OK',
                },
            );

            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }

        return false;
    } catch (error) {
        console.warn('Error requesting location permission:', error);
        return false;
    }
};

export const showPermissionDeniedAlert = (): void => {
    Alert.alert(
        'Location Permission Required',
        'Please enable location access in your device settings to see nearby restaurants.',
        [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ],
    );
};
