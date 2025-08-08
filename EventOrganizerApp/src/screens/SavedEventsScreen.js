import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { getFavoriteEvents, removeFromFavorites } from '../services/eventService';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import EventCard from '../components/EventCard';

const SavedEventsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { refreshFavorites } = useFavorites();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFavoriteEvents = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const result = await getFavoriteEvents(user.uid);
    setLoading(false);
    
    if (result.success) {
      setEvents(result.events);
    } else {
      Alert.alert('Error', 'Failed to load favorite events');
    }
  };

  // Refresh events when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadFavoriteEvents();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavoriteEvents();
    setRefreshing(false);
  };

  const handleEventPress = (event) => {
    navigation.navigate('EventDetail', { event });
  };

  const handleRemoveFromFavorites = (event) => {
    Alert.alert(
      'Remove from Favorites',
      `Are you sure you want to remove "${event.title}" from your favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            // Remove from favorites and refresh the list
            const result = await removeFromFavorites(event.id, user.uid);
            if (result.success) {
              // Refresh both the local list and global favorites context
              await loadFavoriteEvents();
              refreshFavorites();
            } else {
              Alert.alert('Error', 'Failed to remove from favorites');
            }
          }
        }
      ]
    );
  };

  const renderEvent = ({ item }) => (
    <EventCard
      event={item}
      onPress={() => handleEventPress(item)}
      onEdit={null} // No edit functionality in saved events
      onDelete={null} // No delete functionality in saved events
      isOwner={false} // Never show owner actions in saved events
      onRemoveFromFavorites={() => handleRemoveFromFavorites(item)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="heart-outline" size={64} color="#ccc" />
      <Text style={styles.emptyStateTitle}>No Saved Events</Text>
      <Text style={styles.emptyStateText}>
        Events you save will appear here
      </Text>
      <Text style={styles.emptyStateSubtext}>
        Tap the heart icon on any event to save it
      </Text>
    </View>
  );

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Saved Events</Text>
        </View>
        <View style={styles.emptyState}>
          <Ionicons name="log-in-outline" size={64} color="#ccc" />
          <Text style={styles.emptyStateTitle}>Sign In Required</Text>
          <Text style={styles.emptyStateText}>
            Please sign in to view your saved events
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved Events</Text>
      </View>

      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  listContainer: {
    padding: 20,
    paddingTop: 10,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default SavedEventsScreen; 