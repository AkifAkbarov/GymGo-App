import { useSessionStore } from '@/src/store/useSessionStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SummaryScreen() {
    const { history } = useSessionStore();
    const lastSession = history[0]; // Get the most recent session

    const handleBackToHome = () => {
        router.replace('/(tabs)');
    };

    if (!lastSession) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>No recent workout found.</Text>
                <TouchableOpacity style={styles.button} onPress={handleBackToHome}>
                    <Text style={styles.buttonText}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="checkmark-circle" size={80} color="#4caf50" />
                </View>

                <Text style={styles.title}>Workout Complete!</Text>
                <Text style={styles.subtitle}>Great job today.</Text>

                <View style={styles.card}>
                    <Text style={styles.gymName}>{lastSession.gymName}</Text>
                    <Text style={styles.date}>{new Date(lastSession.date).toLocaleString()}</Text>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Duration</Text>
                        <Text style={styles.value}>{lastSession.duration.toFixed(0)} min</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Total Cost</Text>
                        <Text style={styles.costValue}>{lastSession.cost.toFixed(2)} ₼</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.button} onPress={handleBackToHome}>
                    <Text style={styles.buttonText}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        flex: 1,
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 40,
    },
    card: {
        backgroundColor: '#fff',
        width: '100%',
        padding: 25,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
        marginBottom: 40,
    },
    gymName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 5,
    },
    date: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
        marginBottom: 20,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginBottom: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    label: {
        fontSize: 16,
        color: '#666',
    },
    value: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    costValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 30,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    errorText: {
        fontSize: 18,
        color: '#666',
        marginBottom: 20,
    },
});
