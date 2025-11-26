import { doc, setDoc } from 'firebase/firestore';
import { db } from '../src/config/firebase';
import { GYMS } from '../src/constants/mockData';

export const seedGyms = async () => {
    console.log('Seeding gyms...');
    try {
        for (const gym of GYMS) {
            await setDoc(doc(db, 'gyms', gym.id), gym);
            console.log(`Seeded gym: ${gym.name}`);
        }
        console.log('Seeding complete!');
    } catch (error) {
        console.error('Error seeding gyms:', error);
    }
};
