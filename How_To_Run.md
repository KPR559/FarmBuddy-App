# 🚀 How to Run KrishiMitra

## Prerequisites Setup

### 1. Install Node.js
- Download from https://nodejs.org/ (version 16 or higher)
- Verify installation: `node --version` and `npm --version`

### 2. Install Expo CLI
```bash
npm install -g @expo/cli
```

### 3. Install Expo Go App
- **Android**: https://play.google.com/store/apps/details?id=host.exp.exponent
- **iOS**: https://apps.apple.com/app/expo-go/id982107779

## Running the App

### Step 1: Install Dependencies
```bash
cd KrishiMitra
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

This will open Expo DevTools in your browser and show a QR code.

### Step 3: Run on Device/Simulator

#### Option A: Physical Device
1. Open Expo Go app
2. Scan the QR code from the terminal/browser
3. App will load on your device

#### Option B: Android Simulator
1. Install Android Studio
2. Set up Android Virtual Device (AVD)
3. Run: `npm run android`

#### Option C: iOS Simulator (macOS only)
1. Install Xcode
2. Run: `npm run ios`

#### Option D: Web Browser
```bash
npm run web
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator (macOS only)
- `npm run web` - Run in web browser
- `npm test` - Run tests
- `npm run lint` - Check code quality

## Troubleshooting

### Common Issues:

1. **"Cannot connect to Metro"**
   ```bash
   npx expo start --clear
   ```

2. **"Module not found"**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Android build issues**
   - Make sure Android Studio is installed
   - Accept all SDK licenses in Android Studio

4. **iOS build issues** (macOS only)
   - Make sure Xcode is installed
   - Accept Xcode license: `sudo xcodebuild -license accept`

### Getting Help:
- Check Expo documentation: https://docs.expo.dev/
- Visit React Native docs: https://reactnative.dev/
- Join Expo Discord: https://chat.expo.dev/

## Development Tips

1. **Hot Reload**: Changes automatically reflect in the app
2. **DevTools**: Press `d` in terminal to open developer menu
3. **Logs**: Check terminal and browser console for errors
4. **Debug**: Use React Developer Tools browser extension

## Next Steps After Running

1. Explore the app screens (Home, Crops, Market, Community)
2. Review the code structure in `src/` directory
3. Start implementing backend integration
4. Add real API calls for weather and market data
5. Implement user authentication

Happy coding! 🌾
