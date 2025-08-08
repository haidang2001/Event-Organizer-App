import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

// Create a new event
export const createEvent = async (eventData, userId) => {
  try {
    const eventWithMetadata = {
      ...eventData,
      createdBy: userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    const docRef = await addDoc(collection(db, 'events'), eventWithMetadata);
    return { success: true, eventId: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get all events
export const getEvents = async () => {
  try {
    const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const events = [];
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, events };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get events created by a specific user
export const getUserEvents = async (userId) => {
  try {
    const q = query(
      collection(db, 'events'), 
      where('createdBy', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const events = [];
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, events };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update an event
export const updateEvent = async (eventId, eventData) => {
  try {
    const eventRef = doc(db, 'events', eventId);
    await updateDoc(eventRef, {
      ...eventData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete an event
export const deleteEvent = async (eventId) => {
  try {
    await deleteDoc(doc(db, 'events', eventId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Add event to favorites
export const addToFavorites = async (eventId, userId) => {
  try {
    const favoriteData = {
      eventId,
      userId,
      addedAt: serverTimestamp()
    };
    
    const docRef = await addDoc(collection(db, 'favorites'), favoriteData);
    return { success: true, favoriteId: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Remove event from favorites
export const removeFromFavorites = async (eventId, userId) => {
  try {
    const q = query(
      collection(db, 'favorites'),
      where('eventId', '==', eventId),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    
    const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get user's favorite events
export const getFavoriteEvents = async (userId) => {
  try {
    const q = query(
      collection(db, 'favorites'),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    const favoriteIds = querySnapshot.docs.map(doc => doc.data().eventId);
    
    if (favoriteIds.length === 0) {
      return { success: true, events: [] };
    }
    
    // Get the actual event data for favorite events
    const events = [];
    for (const eventId of favoriteIds) {
      const eventQuery = query(collection(db, 'events'), where('__name__', '==', eventId));
      const eventSnapshot = await getDocs(eventQuery);
      eventSnapshot.forEach((doc) => {
        events.push({ id: doc.id, ...doc.data() });
      });
    }
    
    return { success: true, events };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Check if an event is in user's favorites
export const isEventFavorite = async (eventId, userId) => {
  try {
    const q = query(
      collection(db, 'favorites'),
      where('eventId', '==', eventId),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    return { success: true, isFavorite: !querySnapshot.empty };
  } catch (error) {
    return { success: false, error: error.message };
  }
}; 