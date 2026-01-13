import { useSessionStore } from '@/src/store/useSessionStore';
import { FontAwesome } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native';

export default function ScanScreen() {
    // Session Store
    const { isSessionActive, currentGym, accumulatedCost, endSession, updateCost } = useSessionStore();

    // Camera State
    const [permission, requestPermission] = useCameraPermissions();
    const isFocused = useIsFocused();
    const [scanned, setScanned] = useState(false);

    // Active Session Timer Logic
    useEffect(() => {
        let interval: any;
        if (isSessionActive) {
            interval = setInterval(updateCost, 1000);
        }
        return () => clearInterval(interval);
    }, [isSessionActive, updateCost]);

    // Reset scanner when screen comes into focus
    useEffect(() => {
        if (isFocused) {
            setScanned(false);
        }
    }, [isFocused]);

    const handleBarCodeScanned = ({ data }: { data: string }) => {
        setScanned(true);
        Vibration.vibrate();
        // Strict Router: Navigate immediately
        router.push(`/confirm-session?gymId=${data}`);
    };

    const handleCheckout = () => {
        Alert.alert(
            'End Session',
            `Total Cost: ${accumulatedCost.toFixed(2)} ₼`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm Payment',
                    onPress: () => {
                        endSession();
                        router.replace('/summary');
                    }
                },
            ]
        );
    };

    // 4. Debugging & Recovery
    console.log("ScanScreen Render:", { isSessionActive, currentGymName: currentGym?.name });

    // 1. If Session is Active, show the Dashboard
    // Use optional chaining or check just isSessionActive if we want to show a loading state
    if (isSessionActive) {
        if (!currentGym) {
            return (
                <View style={[styles.activeContainer, { justifyContent: 'center', alignItems: 'center' }]}>
                    <Text>Loading Session Details...</Text>
                </View>
            );
        }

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

    // 2. Permission Handling
    if (!permission) return <View />;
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

    // 3. Camera Scanning View
    // Logic: Only scan if !scanned AND isFocused
    const shouldScan = !scanned && isFocused;

    return (
        <View style={styles.container}>
            {/* 
                 Performance Optimization:
                 Conditional rendering or passing undefined to the callback is key.
                 Passing undefined completely disables the processing overhead.
             */}
            <CameraView
                style={StyleSheet.absoluteFillObject}
                facing="back"
                onBarcodeScanned={shouldScan ? handleBarCodeScanned : undefined}
            />

            <View style={styles.overlay}>
                <Text style={styles.title}>Scan to Start</Text>
                <View style={styles.scannerFrame} />
                <Text style={styles.subtitle}>Align QR code within the frame</Text>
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
        marginBottom: 40,
        textShadowColor: 'rgba(0,0,0,0.75)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#ddd',
        marginTop: 20,
    },
    scannerFrame: {
        width: 250,
        height: 250,
        borderWidth: 2,
        borderColor: '#007AFF',
        borderRadius: 20,
    },
    // Active Session Styles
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
