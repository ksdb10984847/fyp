# SwiftTrack - Bus Tracking App

A React Native Expo app for tracking buses in real-time with authentication and navigation.

## Features

- **Authentication System**
  - Login screen with email/phone and password
  - Sign up with form validation
  - Forgot password functionality
  - Google sign-in integration

- **SwiftTrack Homepage**
  - Real-time map display
  - Quick actions (Book Seat, Track Bus, Pay Fare)
  - Upcoming trip information
  - Suggested destinations

- **Navigation**
  - Bottom tab navigation (Home, Routes, Tickets, Profile)
  - Stack navigation for authentication flow

## Tech Stack

- React Native with Expo
- TypeScript
- React Navigation
- React Native Maps
- Expo Vector Icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on device:
   - Scan QR code with Expo Go app
   - Or run `npm run web` for web version

## Project Structure

- `App.tsx` - Main app component with navigation
- `AuthContext.tsx` - Authentication context
- `Login.tsx` - Login screen
- `SignUp.tsx` - Registration screen  
- `ForgotPassword.tsx` - Password reset screen
- `Home.tsx` - SwiftTrack homepage with map
- `MainApp.tsx` - Main app with bottom tabs
- Other screens: `Routes.tsx`, `Tickets.tsx`, `Profile.tsx`, `Settings.tsx`