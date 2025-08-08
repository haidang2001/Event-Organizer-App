# Event Organizer App

A comprehensive React Native application for event management with Firebase authentication and data storage. Users can discover, create, manage, and save events with a modern, intuitive interface.

## Features

### Authentication
- **Sign Up/Sign In**: Email and password authentication using Firebase Auth
- **Form Validation**: Comprehensive validation for all user inputs
- **Secure Authentication Flow**: Automatic redirection based on authentication status

### Event Management
- **Create Events**: Users can create new events with detailed information
- **Edit Events**: Event creators can modify their events
- **Delete Events**: Event creators can delete their events with confirmation
- **Event Discovery**: Browse all events with search functionality
- **Event Details**: Comprehensive event information display

### Favorites System
- **Save Events**: Users can save events to their favorites
- **Favorites List**: Dedicated screen to view saved events
- **Remove from Favorites**: Easy removal from favorites list

### User Interface
- **Modern Design**: Clean, intuitive interface inspired by modern mobile apps
- **Responsive Layout**: Optimized for different screen sizes
- **Smooth Navigation**: Tab-based navigation with stack navigation for details
- **Search Functionality**: Find events by title, description, or location

## Tech Stack

- **React Native**: Cross-platform mobile development
- **Firebase**: Authentication and Firestore database
- **React Navigation**: Navigation between screens
- **Expo**: Development platform and tools
- **Vector Icons**: Beautiful iconography

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Firebase project

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EventOrganizerApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication with Email/Password
   - Create a Firestore database
   - Get your Firebase configuration

4. **Configure Firebase**
   - Open `src/services/firebase.js`
   - Replace the placeholder configuration with your actual Firebase config:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project-id.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project-id.appspot.com",
     messagingSenderId: "your-messaging-sender-id",
     appId: "your-app-id"
   };
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── EventCard.js    # Event display component
├── contexts/           # React contexts
│   └── AuthContext.js  # Authentication state management
├── navigation/         # Navigation configuration
│   └── AppNavigator.js # Main navigation structure
├── screens/           # App screens
│   ├── SignInScreen.js
│   ├── SignUpScreen.js
│   ├── DashboardScreen.js
│   ├── SavedEventsScreen.js
│   ├── CreateEventScreen.js
│   └── EventDetailScreen.js
├── services/          # API and external services
│   ├── firebase.js    # Firebase configuration
│   ├── authService.js # Authentication functions
│   └── eventService.js # Event CRUD operations
└── utils/             # Utility functions
    └── validation.js  # Form validation functions
```

## Usage

### Authentication
1. Launch the app
2. Sign up with email and password or sign in with existing credentials
3. You'll be automatically redirected to the main app after successful authentication

### Creating Events
1. Navigate to the "Discover" tab
2. Tap the "+" button in the top right
3. Fill in all required event details
4. Tap "Create Event"

### Managing Events
1. View your created events in the "Discover" tab
2. Tap on an event to view details
3. Use the "Edit" button to modify your events
4. Use the "Delete" button to remove events (with confirmation)

### Saving Events
1. Browse events in the "Discover" tab
2. Tap the heart icon on any event to save it
3. View saved events in the "Saved" tab
4. Remove from favorites by tapping the heart icon again

### Searching Events
1. Use the search bar in the "Discover" tab
2. Search by event title, description, or location
3. Results update in real-time as you type

## Firebase Database Structure

### Collections

**events**
```javascript
{
  id: "auto-generated",
  title: "Event Title",
  description: "Event Description",
  date: "2024-01-01T00:00:00.000Z",
  time: "18:00",
  location: "Event Location",
  price: 0,
  createdBy: "user-uid",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

**favorites**
```javascript
{
  id: "auto-generated",
  eventId: "event-id",
  userId: "user-uid",
  addedAt: "timestamp"
}
```

## Security Rules

Make sure to set up proper Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Events can be read by anyone, but only created/updated/deleted by authenticated users
    match /events/{eventId} {
      allow read: if true;
      allow write: if request.auth != null;
      allow delete: if request.auth != null && resource.data.createdBy == request.auth.uid;
    }
    
    // Favorites can only be accessed by the user who created them
    match /favorites/{favoriteId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team. 