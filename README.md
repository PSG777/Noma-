# Noma

A mobile skin health awareness app that helps users photograph a skin area, answer a short questionnaire, and receive an AI-generated informational summary.

**Noma is not a medical device and does not provide diagnoses.**

Built with [Expo](https://expo.dev) and [React Native](https://reactnative.dev).

## Features

- **Guided onboarding** — Intro, sign-in, and loading flow
- **Pre-scan questionnaire** — Collects body location, duration, and recent changes before scanning
- **Camera capture** — Take a photo in-app with crop and image preprocessing
- **Image classification** — Hugging Face inference endpoint analyzes the captured image
- **AI summary** — Google Gemini combines classification results with questionnaire answers into a calm, educational response
- **Results screen** — Animated UI with summary, considerations, and suggested next steps
- **Home & analytics** — Dashboard-style screens for navigation and future health tracking

## How it works

Intro → Sign In → Loading → Analytics → Home (Scan) → Questionnaire (3 steps) → Camera (Explore tab) → Hugging Face classification → Gemini analysis (image + answers) → Results screen

1. User completes a short questionnaire (body location, how long the area has been present, recent changes).
2. User captures a photo via the camera screen.
3. The image is sent to a Hugging Face inference endpoint for classification.
4. Classification scores and questionnaire answers are sent to Gemini 2.5 Flash, which returns a structured JSON summary.
5. Results are displayed with a clear non-diagnostic disclaimer.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Expo SDK 54, React Native 0.81, React 19 |
| Routing | Expo Router (file-based) |
| Language | TypeScript |
| Image classification | Hugging Face Inference (custom endpoint) |
| Text analysis | Google Gemini API (gemini-2.5-flash) |
| Camera & media | expo-camera, expo-media-library, expo-image-manipulator |
| Animation | React Native Reanimated, React Native SVG |

## Prerequisites

- Node.js (LTS recommended)
- npm
- Expo Go on a physical device, or Android Studio / Xcode for emulators
- API keys (see Environment variables below)

## Getting started

### 1. Clone and install

git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd noma
npm install

### 2. Environment variables

Create a .env file in the project root. This file is gitignored and must not be committed.

EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
EXPO_PUBLIC_HF_TOKEN=your_huggingface_token

| Variable | Description |
|----------|-------------|
| EXPO_PUBLIC_GEMINI_API_KEY | Google AI Studio API key for Gemini |
| EXPO_PUBLIC_HF_TOKEN | Hugging Face access token for the inference endpoint |

Note: Variables prefixed with EXPO_PUBLIC_ are bundled into the client app. Never commit .env or hardcode keys in source files.

### 3. Run the app

npm start

This starts Expo with tunnel mode. From the CLI you can open the app in Expo Go (QR code), Android emulator (a), iOS simulator (i), or web (w).

Other scripts:

npm run android
npm run ios
npm run web
npm run lint

## Project structure

noma/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx
│   │   └── explore.tsx
│   ├── questions/
│   ├── intro.tsx
│   ├── sign-in.tsx
│   ├── loading.tsx
│   ├── results.tsx
│   └── analytics.tsx
├── ai/
│   └── gemini-analysis.ts
├── tools/
│   └── huggingface.tsx
├── contexts/
│   └── questions-context.tsx
├── components/
├── constants/
└── assets/

## Important disclaimer

Noma is for informational and educational purposes only.

- It does not diagnose, treat, or prevent any medical condition.
- AI outputs may be inaccurate and should never replace professional medical advice.
- Always consult a qualified healthcare provider or dermatologist for concerns about your skin.

## License

Private project. All rights reserved.
