# TrikshaApp

React Native (Expo) health-monitoring app UI with onboarding, vitals home/trends, drawer dashboard, and lookup sections.

## Prerequisites

- Node.js 18+ (recommended: 20.x)
- npm
- Expo Go app (for device testing) or Android/iOS emulator

## Run Locally

```bash
npm install
npx expo start
```

## Main Features

- Login + Register flow
- First-time onboarding (`Step 1/4` to `4/4`)
- Vitals home cards + trend charts with severity coloring
- Navigation drawer with:
  - User Information
  - Account Information
  - Visit Lookup
  - Anomaly Lookup
  - Additional Features
  - Health Book
  - Share Profile
  - Add Family Member

## Notes

- Do not commit secrets. Use `.env.example` for sample env variables.
- `node_modules` and `.expo` are intentionally gitignored.
