# PostIt - React Native Mobile App with Firebase Authentication

A cross-platform React Native mobile app with Firebase authentication, built with Expo Router for seamless navigation and React Native Paper for UI components.

## Features

- ✅ **Cross-platform**: Works on both Android and iOS
- ✅ **Firebase Authentication**: Email/password login and registration
- ✅ **Secure Token Storage**: Uses expo-secure-store for token persistence
- ✅ **Form Validation**: React Hook Form with comprehensive validation
- ✅ **Material Design**: React Native Paper components with theming
- ✅ **File-based Routing**: Expo Router with authentication guards
- ✅ **State Management**: Zustand for lightweight state management
- ✅ **Auto-login**: Persistent authentication sessions
- ✅ **Loading States**: Proper loading and error handling

## Tech Stack

- **Framework**: Expo (React Native)
- **Authentication**: Firebase Auth
- **Navigation**: Expo Router
- **UI Components**: React Native Paper
- **Form Handling**: React Hook Form
- **State Management**: Zustand
- **Secure Storage**: expo-secure-store
- **Language**: TypeScript

## Project Structure

```
postit/
├── app/                          # Expo Router file-based routing
│   ├── _layout.tsx              # Root layout with auth guard
│   ├── (auth)/                  # Authentication screens
│   │   ├── _layout.tsx          # Auth stack navigator
│   │   ├── login.tsx            # Login screen
│   │   └── register.tsx         # Registration screen
│   └── (app)/                   # Protected screens
│       ├── _layout.tsx          # App stack navigator
│       └── home.tsx             # Home screen
├── src/
│   ├── services/
│   │   ├── firebase.ts          # Firebase configuration
│   │   └── auth.ts              # Authentication service
│   ├── store/
│   │   └── authStore.ts         # Zustand auth store
│   ├── components/              # Reusable components
│   ├── hooks/                   # Custom hooks
│   └── utils/                   # Utility functions
├── firebase.json                # Firebase project config
├── app.json                     # Expo configuration
└── package.json                 # Dependencies
```

## Setup Instructions

### 1. Prerequisites

- Node.js >= 20.19.4 (recommended)
- npm or yarn
- Expo Go app on your mobile device (optional)
- Firebase account

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

#### 3.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Follow the setup wizard
4. Enable Authentication with Email/Password provider

#### 3.2 Get Firebase Config

1. In your Firebase project, go to Project Settings
2. Scroll down to "Your apps" section
3. Click "Add app" → Web app
4. Register your app and copy the config object

#### 3.3 Update Firebase Configuration

Open `src/services/firebase.ts` and replace the placeholder config:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

#### 3.4 Enable Authentication

1. In Firebase Console → Authentication → Sign-in method
2. Enable "Email/Password" provider
3. Save changes

### 4. Run the App

#### Development Server
```bash
npm start
# or for offline mode
npx expo start --offline
```

#### Platform-specific Commands
```bash
# iOS Simulator
npm run ios

# Android Emulator  
npm run android

# Web Browser
npm run web
```

## Usage

### 1. Registration Flow
1. Open the app (defaults to login screen)
2. Tap "Sign Up" to create new account
3. Enter email and password (minimum 6 characters)
4. Confirm password
5. Tap "Create Account"
6. Automatically redirects to home screen on success

### 2. Login Flow
1. Enter existing email and password
2. Tap "Sign In"
3. Redirects to home screen on success
4. Invalid credentials show error messages

### 3. Auto-login
- App remembers authentication state
- Users stay logged in across app restarts
- Secure token storage using expo-secure-store

### 4. Logout
- Tap "Sign Out" button on home screen
- Clears authentication state and redirects to login

## Development

### Testing on Mobile Devices

#### Using Expo Go (Recommended for Development)
1. Install Expo Go from App Store (iOS) or Play Store (Android)
2. Run `npm start` and scan the QR code
3. App loads directly on your device

#### Using Simulators
```bash
# iOS Simulator (macOS only)
npm run ios

# Android Emulator
npm run android
```

### Testing Authentication

1. **Create Test Account**: Use the registration flow with a test email
2. **Login/Logout**: Test the complete authentication cycle
3. **Form Validation**: Try invalid emails, short passwords
4. **Persistence**: Close and reopen app to test auto-login
5. **Error Handling**: Test with wrong credentials

### Adding New Screens

1. Create new file in `app/` directory
2. Expo Router automatically creates routes
3. Use authentication guards in layouts
4. Add navigation links using `router.push()`

## Troubleshooting

### Common Issues

#### Network/Fetch Errors
```bash
# Use offline mode to bypass network issues
npx expo start --offline
```

#### Node.js Version Warnings
- App works with Node.js 20.18.3+ despite warnings
- Warnings are about recommended version 20.19.4+

#### Firebase Authentication Errors
- Check Firebase configuration in `src/services/firebase.ts`
- Ensure Email/Password provider is enabled in Firebase Console
- Verify project ID matches in `firebase.json`

#### Metro Bundler Issues
```bash
# Clear cache and restart
npx expo start --clear
```

#### iOS/Android Build Issues
```bash
# Reset and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Debug Mode

Enable additional logging in development:
```typescript
// In src/services/firebase.ts
import { connectAuthEmulator } from 'firebase/auth';

// Add for local testing (optional)
if (__DEV__) {
  connectAuthEmulator(auth, 'http://localhost:9099');
}
```

## Security Considerations

- ✅ Passwords are handled securely by Firebase Auth
- ✅ Tokens stored in secure keychain/keystore via expo-secure-store
- ✅ Form validation prevents common input errors
- ✅ Authentication state properly managed across app lifecycle

## Next Steps

### Potential Enhancements

1. **Password Reset**: Implement forgot password flow
2. **Social Login**: Add Google/Apple Sign-In
3. **Profile Management**: User profile editing
4. **Email Verification**: Require email confirmation
5. **Biometric Auth**: Face/Touch ID integration
6. **Multi-factor Auth**: Enhanced security
7. **Deep Linking**: Handle auth redirects
8. **Push Notifications**: User engagement

### Production Deployment

1. **Build for Production**:
   ```bash
   # Install EAS CLI
   npm install -g @expo/eas-cli
   
   # Configure builds
   eas build:configure
   
   # Build for stores
   eas build --platform all
   ```

2. **App Store Deployment**:
   - Configure app icons and splash screens
   - Set up proper bundle identifiers
   - Submit through EAS Submit service

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
1. Check the troubleshooting section above
2. Review [Expo Documentation](https://docs.expo.dev/)
3. Check [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
4. Review [React Native Paper Components](https://callstack.github.io/react-native-paper/)