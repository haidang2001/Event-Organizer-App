import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getFavoriteEvents, isEventFavorite } from '../services/eventService';

const FavoritesContext = createContext({});

export const useFavorites = () => {
  return useContext(FavoritesContext);
};

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favoriteEvents, setFavoriteEvents] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFavoriteEvents();
    } else {
      setFavoriteEvents(new Set());
      setLoading(false);
    }
  }, [user]);

  const loadFavoriteEvents = async () => {
    if (!user) return;
    
    setLoading(true);
    const result = await getFavoriteEvents(user.uid);
    setLoading(false);
    
    if (result.success) {
      const favoriteIds = new Set(result.events.map(event => event.id));
      setFavoriteEvents(favoriteIds);
    }
  };

  const checkIfFavorite = async (eventId) => {
    if (!user) return false;
    
    const result = await isEventFavorite(eventId, user.uid);
    return result.success ? result.isFavorite : false;
  };

  const addToFavorites = (eventId) => {
    setFavoriteEvents(prev => new Set([...prev, eventId]));
  };

  const removeFromFavorites = (eventId) => {
    setFavoriteEvents(prev => {
      const newSet = new Set(prev);
      newSet.delete(eventId);
      return newSet;
    });
  };

  const isFavorite = (eventId) => {
    return favoriteEvents.has(eventId);
  };

  const refreshFavorites = () => {
    loadFavoriteEvents();
  };

  const value = {
    favoriteEvents,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    refreshFavorites,
    loading
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}; 