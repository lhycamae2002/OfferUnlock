# OfferUnlock – React Native Onboarding Challenge

A high‑conversion mobile onboarding flow built with React Native (Expo).
The app guides users through authentication and a multi‑step wizard to unlock an offer.

---

## ✅ Features

- Sign Up & Login Flow
- 3‑Step Lead Wizard with validation
- Draft state persistence (resume where you left off)
- Custom animated fluid progress bar
- Result / Offer Unlocked screen
- Unit & Integration tests
- AI governance using `.agent`

---

## 🧰 Tech Stack

- React Native (Expo – Managed Workflow)
- TypeScript
- React Navigation
- React Context (State Management)
- AsyncStorage (Persistence)
- Animated API (Custom UI)
- Jest + React Native Testing Library

---

## 🏗️ Architecture

- **State management:** React Context — `AuthProvider` ([src/context/AuthContext.tsx](src/context/AuthContext.tsx)) holds authentication state with `useAuth()`; `WizardProvider` ([src/context/WizardContext.tsx](src/context/WizardContext.tsx)) manages the multi-step wizard and persists drafts via [src/utils/wizardDraft.ts](src/utils/wizardDraft.ts). Rationale: lightweight, idiomatic, and avoids Redux boilerplate while keeping global state explicit and testable.

- **Folder structure:** organized by responsibility for clarity and scalability:
	- **`src/api`:** API/service wrappers (e.g., [src/api/auth.ts](src/api/auth.ts))
	- **`src/components`:** reusable UI components
	- **`src/context`:** global providers and hooks
	- **`src/navigation`:** navigation setup
	- **`src/screens`:** screen components and view logic
	- **`src/utils`:** helpers and persistence utilities
	- **`src/tests`:** unit and integration tests


## 📦 Prerequisites

| Tool | Version |
|----|----|
| Node.js | 20.19.6 |
| Android Studio | [2023.1.1](https://edgedl.me.gvt1.com/edgedl/android/studio/install/2023.1.1.26/android-studio-2023.1.1.26-windows.exe) |
| Xcode | [16.1](https://developer.apple.com/services-account/download?path=/Developer_Tools/Xcode_16.1/Xcode_16.1.xip) |
| Expo CLI | Included via npx |

> ⚠️ iOS Simulator requires macOS + Xcode

---

## 🚀 Install & Run

### 📱 Running on Android (Windows 11)
1. Install [Android Studio]((https://edgedl.me.gvt1.com/edgedl/android/studio/install/2023.1.1.26/android-studio-2023.1.1.26-windows.exe))
2. Create & start an Android Virtual Device(API 36)
3. Install [Node.js](https://nodejs.org/dist/v20.19.6/node-v20.19.6-x64.msi)
4. Install dependencies:
```bash
npm install -g expo-cli
npm install
```
5. Run:
```bash
npm start
```
To start with clear cache
```
npx expo start -c
```
6. Press "a" to launch Android Emulator


### 🍎 Running on iOS Simulator (macOS only)
1. Install [Xcode16.1](https://developer.apple.com/services-account/download?path=/Developer_Tools/Xcode_16.1/Xcode_16.1.xip)
2. Start iOS Simulator
3. Install Node.js using brew command 
- Download and install Homebrew (if not already installed)
```
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```
- Download and install Node.js:
```
brew install node@20
brew link --force --overwrite node@20
```
- Verify the Node.js version:
```
node -v 
```
Should print "v20.19.6".
- Verify npm version:
```
npm -v
```
Should print "10.8.2".

4. Install dependencies:
```bash
npm install -g expo-cli
npm install
```
5. Run:
```bash
npm start
```
To start with clear cache
```
npx expo start -c
```
6. Press "i"

## 🧪 Testing
Run tests
```bash
npm test
```
### Includes tests for:
- validation utils.
- SignupScreen, LoginScrenn integration
- WizardContext persistence

## ⚖️ Trade‑offs
- No real backend (mocked auth)
- Minimal visual design system
- No password recovery flow

