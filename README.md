# Skole App

A React Native application for searching and selecting schools, with a login screen for the selected school.

## Features

- **School Search Screen**: Search for schools using the Skoleintra API
- **Debounced Search**: 500ms debounce to prevent excessive API calls
- **Real-time Results**: Shows up to 50 school results as you type
- **Loading States**: Progress spinner during search
- **Error Handling**: User-friendly error messages
- **Navigation**: Seamless navigation between search and login screens
- **State Management**: Zustand for managing selected school state

## Technology Stack

- **React Native** (CLI, not Expo)
- **TypeScript**
- **React Navigation** (Stack Navigator)
- **Zustand** (State Management)
- **React Native Safe Area Context**

## API Integration

The app integrates with the Skoleintra API:
- **Endpoint**: `https://nsimain.m.skoleintra.dk/restapi/sites/v1?startsWith=SEARCH_QUERY`
- **Headers**: `Accept: application/json`
- **Response**: Array of school objects with id, name, and optional url

## Project Structure

```
src/
├── components/          # Reusable components
│   └── SearchIcon.tsx   # Custom search icon component
├── navigation/          # Navigation setup
│   └── AppNavigator.tsx # Stack navigator configuration
├── screens/             # Screen components
│   ├── SchoolSearchScreen.tsx # Main search screen
│   └── LoginScreen.tsx       # Login screen with selected school
├── store/               # State management
│   └── useSchoolStore.ts     # Zustand store for school selection
└── types/               # TypeScript type definitions
    └── index.ts         # Shared types and interfaces
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS, install CocoaPods dependencies:
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

#### Android
```bash
npx react-native run-android
```

#### iOS
```bash
npx react-native run-ios
```

## Features Implementation

### School Search Screen
- Real-time search with 500ms debounce
- Loading spinner during API calls
- Clear search functionality
- Error handling with user-friendly messages
- Results limited to 50 schools
- Direct navigation to login screen on school selection

### Login Screen
- Displays selected school name
- Back navigation to search screen
- Placeholder for future login form implementation

### State Management
- Zustand store for managing selected school
- Persistent state across navigation
- Clean state management patterns

## Design

The app follows the provided design specifications:
- Dark purple background (#6B46C1)
- White search input and buttons
- Clean, minimal interface
- Proper spacing and typography
- Responsive layout

## Future Enhancements

- Complete login form implementation
- MMKV integration for persistent storage
- Enhanced error handling
- Offline support
- Additional school information display
- User authentication flow