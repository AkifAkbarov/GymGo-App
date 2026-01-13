import { useSessionStore } from '@/src/store/useSessionStore';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ConfirmSessionScreen() {
    const { gymId } = useLocalSearchParams<{ gymId: string }>();
    const { gyms, user, startSession, fetchGyms } = useSessionStore();
    const [gym, setGym] = useState(gyms.find((g) => g.id === gymId));

    useEffect(() => {
        // If gyms are not loaded or not found, try fetching (fallback)
        // In a real app, you might want to fetch the specific gym doc if not in list.
        if (!gym) {
            if (gyms.length === 0) {
                fetchGyms();
            } else {
                // Gym list loaded but id not found
                const found = gyms.find((g) => g.id === gymId);
                setGym(found);
            }
        }
    }, [gyms, gymId, fetchGyms, gym]);

    useEffect(() => {
        // Sync gym when gyms list updates
        const found = gyms.find((g) => g.id === gymId);
        if (found) setGym(found);
    }, [gyms, gymId]);


    const handleStart = async () => {
        if (gymId) {
            try {
                await startSession(gymId);
                // Navigate to the scan tab, which shows the active session view
                // Using replace to prevent going back to confirmation
                router.replace('/(tabs)/scan');
            } catch (error) {
                Alert.alert(
                    "Error Starting Session",
                    "There was a problem starting your session. Please try again.",
                    [{ text: "OK" }]
                );
                console.error("Start session error:", error);
            }
        }
    };

    const handleCancel = () => {
        router.replace('/(tabs)');
    };

    if (!gymId || (!gym && gyms.length > 0)) {
        return (
            <View style={styles.container}>
                <Ionicons name="alert-circle-outline" size={80} color="#ff3b30" />
                <Text style={styles.errorText}>Invalid Gym Code</Text>
                <Text style={styles.subErrorText}>We couldn't find a gym matching this code.</Text>
                <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                    <Text style={styles.cancelButtonText}>Back to Map</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (!gym) {
        return (
            <View style={styles.container}>
                <Text>Loading Gym Details...</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.header}>Confirm Session</Text>

                <View style={styles.gymInfo}>
                    <Ionicons name="barbell-outline" size={40} color="#007AFF" />
                    <View style={styles.gymTextContainer}>
                        <Text style={styles.gymName}>{gym.name}</Text>
                        <Text style={styles.gymAddress}>{gym.address}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.rateContainer}>
                    <Text style={styles.label}>Rate</Text>
                    <Text style={styles.value}>{gym.pricePerMinute} ₼ / min</Text>
                </View>

                <View style={styles.balanceContainer}>
                    <Text style={styles.label}>Your Balance</Text>
                    <Text style={[styles.value, { color: (user?.balance || 0) < 5 ? '#ff3b30' : '#4caf50' }]}>
                        {user?.balance.toFixed(2)} ₼
                    </Text>
                </View>

                <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                    <Text style={styles.startButtonText}>Start Workout</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
        alignItems: 'center',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#333',
    },
    gymInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        width: '100%',
    },
    gymTextContainer: {
        marginLeft: 15,
        flex: 1,
    },
    gymName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    gymAddress: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        width: '100%',
        marginVertical: 20,
    },
    rateContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 15,
    },
    balanceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 40,
    },
    label: {
        fontSize: 16,
        color: '#666',
    },
    value: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    startButton: {
        backgroundColor: '#007AFF',
        width: '100%',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 15,
    },
    startButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cancelButton: {
        padding: 15,
    },
    cancelButtonText: {
        color: '#ff3b30',
        fontSize: 16,
        fontWeight: '600',
    },
    errorText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 10,
    },
    subErrorText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    }
});
