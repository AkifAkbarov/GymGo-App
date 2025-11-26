import { useSessionStore } from '@/src/store/useSessionStore';
import { FontAwesome } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ScanScreen() {
    const { isSessionActive, currentGym, accumulatedCost, startSession, endSession, updateCost, gyms } = useSessionStore();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [isScanning, setIsScanning] = useState(false);

    // Timer for active session
    useEffect(() => {
        let interval: any;
        if (isSessionActive) {
            interval = setInterval(() => {
                updateCost();
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isSessionActive, updateCost]);

    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <TouchableOpacity onPress={requestPermission} style={styles.button}>
                    <Text style={styles.buttonText}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleBarCodeScanned = async ({ type, data }: { type: string; data: string }) => {
        if (isScanning) return;

        setIsScanning(true);
        setScanned(true);

        const gymId = data.trim();

        Alert.alert(
            'Start Session?',
            `Start workout at Gym ID: ${gymId}?`,
            [
                {
                    text: 'Cancel',
                    onPress: () => {
                        // Delay unlocking to prevent immediate re-scan
                        setTimeout(() => {
                            setIsScanning(false);
                            setScanned(false);
                        }, 500);
                    },
                    style: 'cancel'
                },
                {
                    text: 'Start',
                    onPress: async () => {
                        await startSession(gymId);
                        // Keep isScanning true to prevent further scans while navigating/updating
                    }
                }
            ]
        );
    };

    const simulateScan = () => {
        if (gyms.length === 0) {
            Alert.alert('Error', 'No gyms loaded. Please try again.');
            return;
        }
        const randomGym = gyms[Math.floor(Math.random() * gyms.length)];
        startSession(randomGym.id);
    };

    const handleCheckout = () => {
        Alert.alert(
            'End Session',
            `Total Cost: ${accumulatedCost.toFixed(2)} ₼`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Confirm Payment',
                    onPress: () => {
                        endSession();
                        router.replace('/summary');
                    },
                },
            ]
        );
    };

    if (isSessionActive && currentGym) {
        return (
            <View style={styles.activeContainer}>
                <View style={styles.timerContainer}>
                    <FontAwesome name="clock-o" size={60} color="#007AFF" />
                    <Text style={styles.gymName}>{currentGym.name}</Text>
                    <Text style={styles.statusText}>Session Active</Text>
                    <Text style={styles.costText}>{accumulatedCost.toFixed(2)} ₼</Text>
                    <Text style={styles.rateText}>{currentGym.pricePerMinute} ₼ / min</Text>
                </View>

                <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
                    <Text style={styles.checkoutText}>Slide to Check Out</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Real Camera Logic (Commented out as requested, but keeping CameraView for structure) */}
            {
                <CameraView
                    style={StyleSheet.absoluteFillObject}
                    facing="back"
                    onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                />
            }

            <View style={styles.overlay}>
                <Text style={styles.title}>Scan QR Code</Text>
                <Text style={styles.subtitle}>Scan the gym's QR code to start your session</Text>

                <View style={styles.scannerFrame} />

                <TouchableOpacity style={styles.simulateButton} onPress={simulateScan}>
                    <Text style={styles.simulateText}>Simulate Scan QR</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#000',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
        color: '#fff',
    },
    button: {
        alignSelf: 'center',
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#ccc',
        textAlign: 'center',
        marginBottom: 40,
    },
    scannerFrame: {
        width: 250,
        height: 250,
        borderWidth: 2,
        borderColor: '#007AFF',
        borderRadius: 20,
        marginBottom: 40,
    },
    simulateButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 30,
    },
    simulateText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    activeContainer: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'space-between',
        padding: 30,
        paddingTop: 60,
    },
    timerContainer: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    gymName: {
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center',
    },
    statusText: {
        fontSize: 18,
        color: '#4caf50',
        marginTop: 10,
        fontWeight: '600',
    },
    costText: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 30,
    },
    rateText: {
        fontSize: 16,
        color: '#666',
        marginTop: 10,
    },
    checkoutButton: {
        backgroundColor: '#ff3b30',
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    checkoutText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
});
