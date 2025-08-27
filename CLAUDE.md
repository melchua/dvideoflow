# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Core Development
- `npm run ios` - Run app on iOS simulator
- `npm run android` - Run app on Android device/emulator
- `npm run start` - Start Metro bundler
- `cd ios && pod install && cd ..` - Install iOS dependencies (required after package changes)

### Code Quality
- `npm run lint` - Run all linting (rules, formatting, type-check)
- `npm run lint:fix` - Auto-fix linting issues
- `npm run lint:rules` - ESLint only
- `npm run lint:code-format` - Prettier formatting check
- `npm run lint:type-check` - TypeScript type checking
- `npm test` - Run Jest tests
- `npm run test:report` - Run tests with coverage report
- `npx jest <filename>` - Run specific test file
- `npx jest --watch` - Run tests in watch mode

## Architecture Overview

### Project Structure
This is a React Native 0.80.2 application using TypeScript, built with a modular architecture following atomic design principles.

**Key Technologies:**
- React Navigation 7 with stack navigator
- TanStack Query for state management and API calls
- MMKV for persistent storage
- Custom theming system with dark/light modes
- i18next for internationalization
- Reanimated 4 and Worklets for animations

### Core App Structure
```
src/
├── App.tsx              - Root component with providers
├── navigation/          - Navigation setup and types
├── screens/             - Screen components
├── components/          - Atomic design components (atoms/molecules/organisms/templates)
├── hooks/               - Custom hooks organized by domain
├── theme/               - Theming system with variant support
├── services/            - API and external service integrations
├── translations/        - i18n translation files
└── tests/               - Test utilities and mocks
```

### State Management Pattern
The app uses TanStack Query for server state and MMKV for client-side persistence. Domain-specific hooks (like `useUser`) provide query invalidation and fetching patterns.

### Theming System
The theme system supports multiple variants (default/dark) with:
- Dynamic theme switching via ThemeProvider
- Persistent theme storage in MMKV
- Generated styles for backgrounds, borders, fonts, and gutters
- React Navigation theme integration

### Path Aliases
The project uses `@/*` aliases pointing to `src/*` directories, configured in both `babel.config.js` and `tsconfig.json`.

### iOS Build Requirements
iOS builds require CocoaPods dependencies. Run `cd ios && pod install && cd ..` after any package changes or when build fails with Pod-related errors.

### Testing Setup
Jest is configured with React Native Testing Library. Test files use `.test.tsx` or `.test.ts` extensions. Coverage collection focuses on components and App.tsx. The setup includes gesture handler mocks and transform ignore patterns for React Native modules.