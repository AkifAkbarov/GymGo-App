import { auth } from '@/src/config/firebase';
import { useSessionStore } from '@/src/store/useSessionStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import React, { useEffect } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const { user, history, isSessionActive, currentGym, accumulatedCost, logout, fetchHistory } = useSessionStore();

    useEffect(() => {
        fetchHistory();
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            logout();
            router.replace('/(auth)/login');
        } catch (error: any) {
            Alert.alert('Logout Failed', error.message);
        }
    };

    const renderHistoryItem = ({ item }: { item: any }) => (
        <View style={styles.historyItem}>
            <View style={styles.historyIcon}>
                <Ionicons name="barbell-outline" size={24} color="#007AFF" />
            </View>
            <View style={styles.historyInfo}>
                <Text style={styles.historyGym}>{item.gymName}</Text>
                <Text style={styles.historyDate}>{new Date(item.date).toLocaleDateString()}</Text>
            </View>
            <View style={styles.historyStats}>
                <Text style={styles.historyCost}>-{item.cost.toFixed(2)} ₼</Text>
                <Text style={styles.historyDuration}>{item.duration.toFixed(0)} min</Text>
            </View>
        </View>
    );

    if (!user) {
        return (
            <View style={styles.container}>
                <Text>Loading profile...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarText}>{user.name ? user.name[0].toUpperCase() : 'U'}</Text>
                    </View>
                    <View>
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userEmail}>{user.email}</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={24} color="#ff3b30" />
                </TouchableOpacity>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{history.length}</Text>
                    <Text style={styles.statLabel}>Total Workouts</Text>
                </View>
                {/* Add more stats here if needed */}
            </View>

            <View style={styles.walletCard}>
                <Text style={styles.walletLabel}>Current Balance</Text>
                <Text style={styles.walletBalance}>{user.balance ? user.balance.toFixed(2) : '0.00'} ₼</Text>
                <TouchableOpacity style={styles.topUpButton}>
                    <Text style={styles.topUpText}>Top Up</Text>
                </TouchableOpacity>
            </View>

            {isSessionActive && currentGym && (
                <View style={styles.activeSessionCard}>
                    <Text style={styles.activeSessionTitle}>Active Session</Text>
                    <Text style={styles.activeSessionGym}>{currentGym.name}</Text>
                    <Text style={styles.activeSessionCost}>Current Cost: {accumulatedCost.toFixed(2)} ₼</Text>
                </View>
            )}

            <View style={styles.historySection}>
                <Text style={styles.sectionTitle}>Recent Activity</Text>
                {history.length > 0 ? (
                    <FlatList
                        data={history}
                        renderItem={renderHistoryItem}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.historyList}
                    />
                ) : (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyStateText}>No workouts yet. Go to the gym!</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    userEmail: {
        fontSize: 14,
        color: '#666',
    },
    logoutButton: {
        padding: 10,
    },
    statsContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    statItem: {
        marginRight: 30,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
    },
    walletCard: {
        backgroundColor: '#333',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
    },
    walletLabel: {
        color: '#aaa',
        fontSize: 14,
        marginBottom: 5,
    },
    walletBalance: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    topUpButton: {
        backgroundColor: '#4caf50',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    topUpText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    activeSessionCard: {
        backgroundColor: '#e3f2fd',
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#90caf9',
    },
    activeSessionTitle: {
        color: '#1976d2',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    activeSessionGym: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    activeSessionCost: {
        fontSize: 16,
        color: '#007AFF',
        marginTop: 5,
    },
    historySection: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    historyList: {
        paddingBottom: 20,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    historyIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f0f8ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    historyInfo: {
        flex: 1,
    },
    historyGym: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    historyDate: {
        fontSize: 12,
        color: '#888',
    },
    historyStats: {
        alignItems: 'flex-end',
    },
    historyCost: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ff3b30',
    },
    historyDuration: {
        fontSize: 12,
        color: '#666',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 50,
    },
    emptyStateText: {
        color: '#999',
        fontSize: 16,
    },
});
