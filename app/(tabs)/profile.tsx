import { MOCK_USER } from '@/src/constants/mockData';
import { SessionHistoryItem, useSessionStore } from '@/src/store/useSessionStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const { isSessionActive, currentGym, accumulatedCost, history } = useSessionStore();

    const handleLogout = () => {
        router.replace('/(auth)/login');
    };

    const renderHistoryItem = ({ item }: { item: SessionHistoryItem }) => (
        <View style={styles.historyItem}>
            <View style={styles.historyIconContainer}>
                <Ionicons name="barbell-outline" size={24} color="#fff" />
            </View>
            <View style={styles.historyInfo}>
                <Text style={styles.historyGymName}>{item.gymName}</Text>
                <Text style={styles.historyDate}>{new Date(item.date).toLocaleDateString()} • {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
            </View>
            <View style={styles.historyCostContainer}>
                <Text style={styles.historyCost}>-{item.cost.toFixed(2)} ₼</Text>
                <Text style={styles.historyDuration}>{item.duration.toFixed(0)} min</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://ui-avatars.com/api/?name=Akif+Akbarov&background=0D8ABC&color=fff' }}
                    style={styles.avatar}
                />
                <View style={styles.headerText}>
                    <Text style={styles.name}>{MOCK_USER.name}</Text>
                    <Text style={styles.totalWorkouts}>{history.length} Total Workouts</Text>
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutIcon}>
                    <Ionicons name="log-out-outline" size={24} color="#ff3b30" />
                </TouchableOpacity>
            </View>

            <View style={styles.walletCard}>
                <View>
                    <Text style={styles.walletLabel}>Current Balance</Text>
                    <Text style={styles.walletBalance}>{MOCK_USER.balance.toFixed(2)} ₼</Text>
                </View>
                <TouchableOpacity style={styles.topUpButton}>
                    <Text style={styles.topUpText}>Top Up</Text>
                </TouchableOpacity>
            </View>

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
                        <Ionicons name="fitness-outline" size={48} color="#ccc" />
                        <Text style={styles.emptyStateText}>No workouts yet. Go to the gym!</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    headerText: {
        marginLeft: 15,
        flex: 1,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    totalWorkouts: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    logoutIcon: {
        padding: 10,
    },
    walletCard: {
        margin: 20,
        padding: 20,
        borderRadius: 16,
        backgroundColor: '#1a1a1a', // Dark premium background
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    walletLabel: {
        color: '#aaa',
        fontSize: 14,
        marginBottom: 5,
    },
    walletBalance: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
    },
    topUpButton: {
        backgroundColor: '#2ecc71',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    topUpText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    historySection: {
        flex: 1,
        paddingHorizontal: 20,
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
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    historyIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    historyInfo: {
        flex: 1,
    },
    historyGymName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    historyDate: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    historyCostContainer: {
        alignItems: 'flex-end',
    },
    historyCost: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ff3b30',
    },
    historyDuration: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 50,
    },
    emptyStateText: {
        marginTop: 10,
        color: '#999',
        fontSize: 16,
    },
});
