# Planney Mobile

A modern, production-ready daily planner for university students built with **React Native (Expo)**.

## Features
- **Mobile First Auth**: Login/Signup via native screens.
- **Smart Dashboard**: Top priorities, study streak, and progress tracking right on your phone.
- **Offline Mode**: Uses `@react-native-async-storage/async-storage` to ensure you can add tasks with no internet.
- **Pomodoro Focus Timer**: Complete with local push notifications indicating break times and focus sessions (using `expo-notifications`).
- **Course & Analytics Tracking**: Native views using Flexbox to organize your schoolwork.

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- Expo CLI
- Expo Go App (on App Store or Google Play)

### 2. Firebase Setup (Optional for Sync)
Fill your credentials inside `src/config/firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID"
};
```

### 3. Running Locally
Run the following commands in the project directory:
```bash
# Clean install standard Expo packages
npx expo install

# Start the Expo development server
npx expo start
```

Scan the QR code printed in the terminal with your phone using the Expo Go application or camera (on iOS) to load the app directly onto your physical device.
