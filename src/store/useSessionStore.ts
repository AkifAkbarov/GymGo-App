import { addDoc, collection, doc, getDocs, orderBy, query, runTransaction, serverTimestamp, updateDoc } from 'firebase/firestore';
import { create } from 'zustand';
import { db } from '../config/firebase';
import { Gym, User } from '../constants/mockData';

export interface SessionHistoryItem {
    id: string;
    gymName: string;
    date: number; // timestamp
    duration: number; // minutes
    cost: number;
}

interface SessionState {
    user: User | null;
    isSessionActive: boolean;
    currentGym: Gym | null;
    startTime: Date | null;
    accumulatedCost: number;
    history: SessionHistoryItem[];
    gyms: Gym[];
    currentSessionId: string | null;
    activeGymId: string | null;

    setUser: (user: User) => void;
    logout: () => void;
    fetchGyms: () => Promise<void>;
    fetchHistory: () => Promise<void>;
    startSession: (gymId: string) => Promise<void>;
    endSession: () => Promise<void>;
    updateCost: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
    user: null,
    isSessionActive: false,
    currentGym: null,
    startTime: null,
    accumulatedCost: 0,
    history: [],
    gyms: [],
    currentSessionId: null,

    setUser: (user: User) => set({ user }),
    logout: () => set({
        user: null,
        isSessionActive: false,
        currentGym: null,
        startTime: null,
        accumulatedCost: 0,
        history: [],
        currentSessionId: null
    }),

    fetchGyms: async () => {
        try {
            const querySnapshot = await getDocs(collection(db, 'gyms'));
            const gyms: Gym[] = [];
            querySnapshot.forEach((doc) => {
                gyms.push({ id: doc.id, ...doc.data() } as Gym);
            });
            set({ gyms });
        } catch (error) {
            console.error("Error fetching gyms: ", error);
        }
    },

    fetchHistory: async () => {
        const { user } = get();
        if (!user) return;

        try {
            const historyRef = collection(db, 'users', user.id, 'history');
            const q = query(historyRef, orderBy('date', 'desc'));
            const querySnapshot = await getDocs(q);

            const history: SessionHistoryItem[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                // Convert Firestore timestamp to number if needed, or handle as is.
                // Assuming we store serverTimestamp, we get it back as Timestamp object.
                // For simplicity in UI, we convert to millis.
                const dateMillis = data.date?.toMillis ? data.date.toMillis() : Date.now();

                history.push({
                    id: doc.id,
                    gymName: data.gymName,
                    cost: data.cost,
                    duration: data.duration,
                    date: dateMillis
                });
            });
            set({ history });
        } catch (error) {
            console.error("Error fetching history: ", error);
        }
    },

    startSession: async (gymId: string) => {
        const { user, gyms } = get();
        if (!user) throw new Error("User not logged in");

        const gym = gyms.find((g) => g.id === gymId);
        if (!gym) throw new Error("Gym not found");

        try {
            const sessionData = {
                userId: user.id,
                gymId: gym.id,
                gymName: gym.name,
                startTime: serverTimestamp(),
                status: 'active',
            };

            const docRef = await addDoc(collection(db, 'sessions'), sessionData);

            set({
                isSessionActive: true,
                currentGym: gym,
                startTime: new Date(),
                accumulatedCost: 0,
                currentSessionId: docRef.id,
            });
        } catch (error) {
            console.error("Error starting session: ", error);
        }
    },

    endSession: async () => {
        const { startTime, currentGym, accumulatedCost, history, currentSessionId, user } = get();

        if (startTime && currentGym && currentSessionId && user) {
            const now = new Date();
            const durationInMinutes = (now.getTime() - startTime.getTime()) / 60000;

            try {
                // 1. Update Session Document
                await updateDoc(doc(db, 'sessions', currentSessionId), {
                    endTime: serverTimestamp(),
                    status: 'completed',
                    duration: durationInMinutes,
                    cost: accumulatedCost,
                });

                // 2. Transaction: Deduct Balance AND Add History
                await runTransaction(db, async (transaction) => {
                    const userRef = doc(db, 'users', user.id);
                    const userDoc = await transaction.get(userRef);
                    if (!userDoc.exists()) {
                        throw "User does not exist!";
                    }

                    // Deduct balance
                    const newBalance = userDoc.data().balance - accumulatedCost;
                    transaction.update(userRef, { balance: newBalance });

                    // Add to history subcollection
                    const newHistoryRef = doc(collection(db, 'users', user.id, 'history'));
                    transaction.set(newHistoryRef, {
                        gymName: currentGym.name,
                        cost: accumulatedCost,
                        date: serverTimestamp(),
                        duration: durationInMinutes,
                        sessionId: currentSessionId
                    });

                    // Update local user state
                    set((state) => ({ user: { ...state.user!, balance: newBalance } }));
                });

                // We can fetch history to ensure sync, or optimistically update.
                // Optimistic update for immediate feedback:
                const newHistoryItem: SessionHistoryItem = {
                    id: currentSessionId, // Use session ID or temp ID
                    gymName: currentGym.name,
                    date: now.getTime(),
                    duration: durationInMinutes,
                    cost: accumulatedCost,
                };

                set({
                    isSessionActive: false,
                    currentGym: null,
                    startTime: null,
                    accumulatedCost: 0,
                    currentSessionId: null,
                    history: [newHistoryItem, ...history],
                });
            } catch (error) {
                console.error("Error ending session: ", error);
            }
        } else {
            // Fallback cleanup if something is missing
            set({
                isSessionActive: false,
                currentGym: null,
                startTime: null,
                accumulatedCost: 0,
                currentSessionId: null,
            });
        }
    },

    updateCost: () => {
        const { startTime, currentGym } = get();
        if (!startTime || !currentGym) return;

        const now = new Date();
        const durationInMinutes = (now.getTime() - startTime.getTime()) / 60000;
        const cost = durationInMinutes * currentGym.pricePerMinute;

        set({ accumulatedCost: cost });
    },
}));
