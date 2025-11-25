import { create } from 'zustand';
import { Gym, GYMS } from '../constants/mockData';

export interface SessionHistoryItem {
    id: string;
    gymName: string;
    date: number; // timestamp
    duration: number; // minutes
    cost: number;
}

interface SessionState {
    isSessionActive: boolean;
    currentGym: Gym | null;
    startTime: Date | null;
    accumulatedCost: number;
    history: SessionHistoryItem[];

    startSession: (gymId: string) => void;
    endSession: () => void;
    updateCost: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
    isSessionActive: false,
    currentGym: null,
    startTime: null,
    accumulatedCost: 0,
    history: [],

    startSession: (gymId: string) => {
        const gym = GYMS.find((g) => g.id === gymId);
        if (!gym) return;

        set({
            isSessionActive: true,
            currentGym: gym,
            startTime: new Date(),
            accumulatedCost: 0,
        });
    },

    endSession: () => {
        const { startTime, currentGym, accumulatedCost, history } = get();

        if (startTime && currentGym) {
            const now = new Date();
            const durationInMinutes = (now.getTime() - startTime.getTime()) / 60000;

            const newHistoryItem: SessionHistoryItem = {
                id: Math.random().toString(36).substr(2, 9),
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
                history: [newHistoryItem, ...history],
            });
        } else {
            set({
                isSessionActive: false,
                currentGym: null,
                startTime: null,
                accumulatedCost: 0,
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
