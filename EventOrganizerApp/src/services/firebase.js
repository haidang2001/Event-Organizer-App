import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCaDE7-qb_XnGI71uS41lAH5F1MHmaj1d4",
  authDomain: "eventorganizerapp-fb44a.firebaseapp.com",
  projectId: "eventorganizerapp-fb44a",
  storageBucket: "eventorganizerapp-fb44a.firebasestorage.app",
  messagingSenderId: "821038936286",
  appId: "1:821038936286:web:5af41f3384a90abade924f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app; 