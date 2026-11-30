# PulseBybit — Open-Source Crypto Price Alert Mobile App

A terminal-inspired, open-source Android mobile application built with **React Native, Expo, TypeScript, SQLite, and the official Bybit V5 Public API** for real-time cryptocurrency price monitoring and instant local push alerts.

> **Market Monitoring Only:** PulseBybit uses strictly public Bybit V5 market data endpoints. No API keys, wallet connections, or order-execution capabilities exist in this application.

---

## Key Features

- **12 Preconfigured Pairs + Custom Watchlist**
  - Preloaded with `BTC`, `ETH`, `SOL`, `BNB`, `XRP`, `DOGE`, `ADA`, `AVAX`, `LINK`, `LTC`, `SUI`, and `TON` (`*USDT` Spot pairs).
  - Star/unstar assets in your personal watchlist or search and add any active Bybit V5 Spot `USDT` pair.
- **Real-Time Bybit V5 Integration**
  - **REST API** (`/v5/market/tickers`, `/v5/market/kline`, `/v5/market/instruments-info`) for initial snapshot hydration, 24h volume/turnover, bid/ask spread, and candlestick charts.
  - **WebSocket** (`wss://stream.bybit.com/v5/public/spot`) with 20-second heartbeat (`{"op":"ping"}`), exponential backoff + jitter reconnection, differential topic subscription management (`<= 10` topics per subscribe frame per Bybit V5 limits), and automatic isolation of unlisted/invalid topics.
- **Comprehensive Alert Engine**
  - `CROSS_ABOVE` — Price crosses above a specified USDT level
  - `CROSS_BELOW` — Price crosses below a specified USDT level
  - `PCT_GAIN` — Percentage surge from live baseline price
  - `PCT_DROP` — Percentage drop from live baseline price
  - Multiple rules per asset, enable/disable switches, edit/delete, configurable cooldowns (`One-Shot`, `1m`, `5m`, `15m`, `1h`, `24h`), custom notes, and persistent SQLite alert history.
- **Custom Notifications & Background Architecture**
  - Distinct Android notification channels with bundled `.wav` sounds (`bullish_alert.wav` & `bearish_alert.wav`) and directional vibration patterns.
  - Dual-layer Android background monitoring:
    1. **Android Foreground Service (`dataSync`)** (`plugins/withAndroidMonitorService.js`) keeping the live stream active and scheduling periodic HeadlessJS checks while armed alerts exist.
    2. **WorkManager (`expo-background-task`)** periodic fallback checks even when the app is closed.

---

## Screens

1. **Dashboard (`Terminal`)** — Market overview, KPI cards, `BTC/ETH/SOL` anchors, 24h leader/laggard, recent alert triggers, and live watchlist preview.
2. **Watchlist (`Markets`)** — Searchable asset list with live price flash animations, personal watchlist filtering, and modal to add any Bybit Spot USDT pair.
3. **Asset Details** — Live price, 24h high/low/volume/turnover, bid/ask spread, interactive SVG candlestick + volume chart (`1m`–`1D`) with overlaid alert target lines, and quick alert buttons.
4. **Create / Edit Alert** — Configure condition type, target price or % threshold, quick % presets, cooldown, sound, vibration, and custom note.
5. **Active Alerts** — Filterable rule manager with live proximity progress bars, enable/disable switches, edit, and delete.
6. **Alert History** — Timestamped log of triggered bullish/bearish alerts stored in SQLite.
7. **Settings** — Notification permissions, custom sound/vibration toggles, one-tap Test Bullish & Test Bearish alerts, default cooldown, background service toggles, and Bybit V5 connection diagnostics.

---

## Tech Stack

- **Framework:** React Native `0.88` + Expo SDK `58` + TypeScript
- **Navigation:** `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`
- **State:** Zustand (`src/store/useMarketStore.ts`)
- **Database:** `expo-sqlite` (WAL mode)
- **Notifications & Background:** `expo-notifications`, `expo-task-manager`, `expo-background-task`, `expo-haptics`, custom Android `ForegroundService` + `HeadlessJsTaskService`
- **Charts & Icons:** `react-native-svg`, `lucide-react-native`

---

## Setup & Installation

### 1. Prerequisites
- Node.js `>= 20`
- Android Studio / Android SDK (`platform-tools`, `platforms`, `build-tools`) and JDK 17 for local APK builds

### 2. Install Dependencies & Configure Environment
```bash
npm install
cp .env.example .env
```

All `.env` values point to Bybit's public V5 endpoints and require **no API keys**:
```env
EXPO_PUBLIC_BYBIT_REST_URL=https://api.bybit.com
EXPO_PUBLIC_BYBIT_WS_URL=wss://stream.bybit.com/v5/public/spot
EXPO_PUBLIC_BYBIT_CATEGORY=spot
EXPO_PUBLIC_WS_PING_INTERVAL_MS=20000
EXPO_PUBLIC_REST_FALLBACK_INTERVAL_MS=15000
EXPO_PUBLIC_BACKGROUND_POLL_MINUTES=15
```

### 3. Verify TypeScript & Automated Tests
```bash
npm run typecheck
npm test
```

### 4. Build & Install on Android
Because this app uses custom bundled notification `.wav` channels, SQLite, and a native Android Foreground Service, build a native Android APK (prebuild + Gradle):
```bash
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```
The installable APK is generated at:
`android/app/build/outputs/apk/debug/app-debug.apk`

Install onto a connected Android device or emulator:
```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

---

## License

MIT License — see [LICENSE](./LICENSE).
