# DVideoFlow

A React Native application with modern architecture and theming support.

## Quick Start

### Prerequisites
- Node.js 20.12+
- React Native CLI
- iOS: Xcode and CocoaPods
- Android: Android Studio

### Initial Setup
1. Install dependencies: `npm install`
2. Check environment: `npx react-native doctor`
3. Install iOS pods: `cd ios && pod install && cd ..`
4. Run on iOS: `npm run ios`
5. Run on Android: `npm run android`

## Development

### Available Scripts
- `npm run start` - Start Metro bundler
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android device/emulator
- `npm run lint` - Run all code quality checks
- `npm run lint:fix` - Auto-fix linting issues
- `npm run test` - Run tests
- `npm run test:report` - Run tests with coverage

### Architecture
- **Framework**: React Native 0.80.2 with TypeScript
- **Navigation**: React Navigation 7
- **State Management**: TanStack Query + MMKV storage
- **Styling**: Custom theming system with dark/light modes
- **Internationalization**: i18next
- **Animation**: React Native Reanimated 4

### Project Structure
```
src/
├── components/     # Atomic design components
├── hooks/         # Domain-specific custom hooks
├── navigation/    # Navigation setup
├── screens/       # Screen components
├── services/      # API integrations
├── theme/         # Theming system
└── translations/  # i18n files
```

## Troubleshooting
- **iOS build fails**: Run `cd ios && pod install && cd ..`
- **Metro cache issues**: `npx react-native start --reset-cache`
