import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { addToFavorites, removeFromFavorites, deleteEvent } from '../services/eventService';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';

const { width } = Dimensions.get('window');

const EventCard = ({ event, onPress, onEdit, onDelete, isOwner = false, onRemoveFromFavorites }) => {
  const { user } = useAuth();
  const { isFavorite, addToFavorites: addToFavoritesContext, removeFromFavorites: removeFromFavoritesContext } = useFavorites();
  const [loading, setLoading] = useState(false);

  const favorite = isFavorite(event.id);

  const handleFavoriteToggle = async () => {
    if (!user) {
      Alert.alert('Error', 'Please sign in to save events');
      return;
    }

    if (favorite) {
      // If removing from favorites and we have a custom handler, use it
      if (onRemoveFromFavorites) {
        onRemoveFromFavorites();
        return;
      }
      
      // Otherwise show default confirmation
      Alert.alert(
        'Remove from Favorites',
        `Are you sure you want to remove "${event.title}" from your favorites?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: async () => {
              await performFavoriteToggle();
            }
          }
        ]
      );
    } else {
      await performFavoriteToggle();
    }
  };

  const performFavoriteToggle = async () => {
    setLoading(true);
    let result;
    
    if (favorite) {
      result = await removeFromFavorites(event.id, user.uid);
      if (result.success) {
        removeFromFavoritesContext(event.id);
      }
    } else {
      result = await addToFavorites(event.id, user.uid);
      if (result.success) {
        addToFavoritesContext(event.id);
      }
    }
    
    setLoading(false);
    
    if (!result.success) {
      Alert.alert('Error', 'Failed to update favorite status');
    }
  };

  const handleDelete = async () => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: async () => {
            const result = await deleteEvent(event.id);
            if (result.success) {
              onDelete && onDelete();
            } else {
              Alert.alert('Error', 'Failed to delete event');
            }
          }
        }
      ]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getRandomColor = () => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.bannerContainer}>
        <View style={[styles.banner, { backgroundColor: getRandomColor() }]}>
          <View style={styles.bannerContent}>
            <View style={styles.bannerLeft}>
              <Text style={styles.bannerTitle}>{event.title}</Text>
              <Text style={styles.bannerLocation}>{event.location}</Text>
              <Text style={styles.bannerDateTime}>
                {formatDate(event.date)} • {formatTime(event.time)}
              </Text>
              <Text style={styles.bannerContact}>
                For Enquiry: +1 (902) 919-3581
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {event.title}
          </Text>
          <View style={styles.cardActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleFavoriteToggle}
              disabled={loading}
            >
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={20}
                color={favorite ? '#ff6b6b' : '#666'}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.cardDateTime}>
            {formatDate(event.date)} • {formatTime(event.time)} • {event.location}
          </Text>
          <Text style={styles.cardPrice}>
            {event.price === 0 ? 'Free' : `$${event.price}`}
          </Text>
        </View>

        {isOwner && onEdit && onDelete && (
          <View style={styles.ownerActions}>
            <TouchableOpacity style={styles.ownerButton} onPress={onEdit}>
              <Ionicons name="create-outline" size={16} color="#007AFF" />
              <Text style={styles.ownerButtonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ownerButton} onPress={handleDelete}>
              <Ionicons name="trash-outline" size={16} color="#ff6b6b" />
              <Text style={[styles.ownerButtonText, { color: '#ff6b6b' }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  bannerContainer: {
    height: 120,
  },
  banner: {
    flex: 1,
    padding: 16,
  },
  bannerContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerLeft: {
    flex: 1,
    marginRight: 16,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  bannerLocation: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 4,
  },
  bannerDateTime: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.8,
    marginBottom: 4,
  },
  bannerContact: {
    fontSize: 10,
    color: '#fff',
    opacity: 0.7,
  },
  bannerRight: {
    alignItems: 'center',
  },
  artistImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  cardActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 12,
    padding: 4,
  },
  cardInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardDateTime: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  ownerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  ownerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16,
  },
  ownerButtonText: {
    fontSize: 14,
    color: '#007AFF',
    marginLeft: 4,
  },
});

export default EventCard; 