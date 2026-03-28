<div align="center">

# React Native Starter Template

### Production-ready mobile boilerplate built for speed, scale, and developer happiness.

[![React Native](https://img.shields.io/badge/React_Native-0.74+-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo_SDK_51+-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5.x-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NativeWind](https://img.shields.io/badge/NativeWind_4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://www.nativewind.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](./CONTRIBUTING.md)
[![Maintained](https://img.shields.io/badge/Maintained-yes-green.svg?style=for-the-badge)](https://github.com/hizouraiz)

---

*Stop wasting the first two weeks of every project on boilerplate. Ship features from day one.*

</div>

---

## What is this?

This is a **battle-tested, production-ready** React Native starter template built with the tools that matter in 2025. It is the exact foundation I use when kicking off startup MVPs — a setup that has been refined across multiple real-world projects and optimized for teams that want to move fast without breaking things.

Everything is pre-wired: routing, authentication, state management, a backend client, theming, linting, testing, and CI/CD. You clone it, rename it, and start shipping features — not configuring tools.

---

## Features

- **Expo Router v3** — File-based navigation with typed routes, layouts, and deep linking out of the box
- **TypeScript strict mode** — Full type safety across the entire codebase, zero `any` tolerance
- **NativeWind v4 (TailwindCSS)** — Utility-first styling with dark mode variants and custom design tokens
- **Zustand** — Lightweight, unopinionated global state management with persistence middleware
- **Supabase** — Auth (email, OAuth, magic link), Postgres database, real-time subscriptions, and storage
- **React Query (TanStack Query v5)** — Server state management with caching, background refetching, and optimistic updates
- **Dark / Light theme** — System-aware theme detection with manual override and persisted preference
- **EAS Build** — Pre-configured `eas.json` for development, preview, and production build profiles
- **Push notifications** — Expo Notifications configured for both FCM (Android) and APNs (iOS)
- **Deep linking** — Universal links and custom URL scheme configured in `app.json`
- **Splash screen + App icon** — Template assets with generation scripts via `expo-asset`
- **ESLint + Prettier** — Strict linting rules with auto-format on save (VSCode settings included)
- **Husky pre-commit hooks** — Lint-staged runs ESLint and Prettier on every commit, no broken code reaches the repo
- **Jest + React Native Testing Library** — Unit and component test setup with coverage reporting
- **GitHub Actions CI/CD** — Automated test runs and EAS builds on pull requests and main branch pushes
- **Absolute imports** — Clean import paths (`@/components/Button` not `../../../components/Button`)
- **Environment variables** — Type-safe `.env` handling with `expo-constants` and Zod validation

---

## Screenshots

| Onboarding | Home | Settings |
|:---:|:---:|:---:|
| ![Onboarding](https://via.placeholder.com/200x400/1a1a2e/61DAFB?text=Onboarding) | ![Home](https://via.placeholder.com/200x400/1a1a2e/3ECF8E?text=Home) | ![Settings](https://via.placeholder.com/200x400/1a1a2e/06B6D4?text=Settings) |

> Replace placeholder images with real screenshots once you have built your UI.

---

## Tech Stack

| Category | Technology | Version |
|---|---|---|
| Framework | React Native | 0.74+ |
| Toolchain | Expo SDK | 51+ |
| Language | TypeScript | 5.x |
| Routing | Expo Router | 3.x |
| Styling | NativeWind (TailwindCSS) | 4.x |
| State | Zustand | 4.x |
| Server state | TanStack Query | 5.x |
| Backend | Supabase | 2.x |
| Testing | Jest + RNTL | Latest |
| CI/CD | GitHub Actions + EAS | — |

---

## Project Structure

```
react-native-starter-template/
├── app/                        # Expo Router file-based routes
│   ├── (auth)/                 # Auth group (login, register, forgot-password)
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/                 # Main app tab group
│   │   ├── _layout.tsx
│   │   ├── index.tsx           # Home tab
│   │   ├── explore.tsx
│   │   └── profile.tsx
│   ├── _layout.tsx             # Root layout (providers, theme, fonts)
│   └── +not-found.tsx          # 404 screen
│
├── components/                 # Reusable UI components
│   ├── ui/                     # Atomic design tokens (Button, Input, Card...)
│   └── shared/                 # Feature-spanning composites
│
├── hooks/                      # Custom React hooks
│   ├── useColorScheme.ts
│   ├── useSession.ts
│   └── useNotifications.ts
│
├── lib/                        # Third-party client configs and utilities
│   ├── supabase.ts             # Supabase client instance
│   ├── queryClient.ts          # React Query client config
│   └── notifications.ts        # Expo push notification helpers
│
├── services/                   # API service layer (data fetching functions)
│   ├── auth.service.ts
│   └── user.service.ts
│
├── stores/                     # Zustand global state stores
│   ├── useAuthStore.ts
│   └── useThemeStore.ts
│
├── types/                      # Shared TypeScript type definitions
│   ├── supabase.ts             # Auto-generated Supabase types
│   └── navigation.ts           # Typed route params
│
├── assets/                     # Images, fonts, and static files
│   ├── fonts/
│   └── images/
│
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI pipeline
│
├── app.json                    # Expo app configuration
├── eas.json                    # EAS Build profiles
├── tailwind.config.js          # NativeWind / TailwindCSS config
├── babel.config.js
├── tsconfig.json
└── package.json
```

---

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+ (or npm / yarn)
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`

### 1. Clone and install

```bash
# Clone the repository
git clone https://github.com/hizouraiz/react-native-starter-template.git my-app
cd my-app

# Install dependencies
pnpm install
```

### 2. Configure environment variables

```bash
# Copy the example env file
cp .env.example .env

# Fill in your values
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key into `.env`
3. Run the SQL migrations in `supabase/migrations/`
4. (Optional) Generate TypeScript types: `pnpm supabase:types`

### 4. Start the development server

```bash
# Start Expo Go compatible dev server
pnpm start

# Or target a specific platform
pnpm ios
pnpm android
```

### 5. Run on a device or simulator

- **iOS Simulator** — Press `i` in the terminal or run `pnpm ios`
- **Android Emulator** — Press `a` in the terminal or run `pnpm android`
- **Physical device** — Scan the QR code with the Expo Go app

---

## Environment Variables

Create a `.env` file in the project root. All client-side variables must be prefixed with `EXPO_PUBLIC_`.

```bash
# Supabase
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=

# App config
EXPO_PUBLIC_APP_ENV=development   # development | staging | production
```

All variables are validated at runtime using Zod in `lib/env.ts`. The app will throw a descriptive error on startup if required variables are missing.

---

## Available Scripts

| Command | Description |
|---|---|
| `pnpm start` | Start the Metro bundler |
| `pnpm ios` | Start on iOS simulator |
| `pnpm android` | Start on Android emulator |
| `pnpm web` | Start in web browser |
| `pnpm test` | Run Jest test suite |
| `pnpm test:coverage` | Run tests with coverage report |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint with auto-fix |
| `pnpm format` | Run Prettier |
| `pnpm typecheck` | Run TypeScript compiler check |
| `pnpm supabase:types` | Regenerate Supabase TypeScript types |
| `pnpm build:preview` | Trigger EAS preview build |
| `pnpm build:prod` | Trigger EAS production build |

---

## EAS Build

This template includes a fully configured `eas.json` with three build profiles:

```bash
# Development build (includes dev client)
eas build --profile development --platform ios

# Preview build (internal distribution)
eas build --profile preview --platform all

# Production build (store submission)
eas build --profile production --platform all
```

---

## Testing

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test --watch

# Coverage report
pnpm test:coverage
```

Tests live alongside their source files in `__tests__/` directories or as `*.test.tsx` sibling files. The setup includes:

- **Jest** configured with `jest-expo` preset
- **React Native Testing Library** for component tests
- **MSW** for API mocking
- Global test utilities in `jest.setup.ts`

---

## CI/CD Pipeline

The included GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push and pull request:

1. Type check (`pnpm typecheck`)
2. Lint (`pnpm lint`)
3. Unit tests (`pnpm test`)
4. EAS preview build (on `main` branch merges only)

Add your `EXPO_TOKEN` secret to GitHub repository settings to enable EAS builds in CI.

---

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting a pull request.

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature-name`
3. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/)
4. Push and open a pull request against `main`

Please ensure all tests pass and linting is clean before submitting.

---

## License

Distributed under the MIT License. See [LICENSE](./LICENSE) for details.

---

## Author

<div align="center">

**Zouraiz Khan**

Lead Software Engineer — 8+ years building production mobile and web applications, specializing in React Native startup MVPs.

[![GitHub](https://img.shields.io/badge/GitHub-hizouraiz-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hizouraiz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-zouraizkhan-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/zouraizkhan)

---

*If this template saved you time, consider giving it a star.*

[![Star on GitHub](https://img.shields.io/github/stars/hizouraiz/react-native-starter-template?style=for-the-badge&logo=github&color=FFD700)](https://github.com/hizouraiz/react-native-starter-template)

</div>
