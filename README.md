# FarmBuddy - Your Smart Farming Assistant

**Live:** [farm-buddy-app.vercel.app](http://farm-buddy-app.vercel.app/)

FarmBuddy is a comprehensive mobile application designed to assist farmers with modern farming techniques, real-time weather data, market prices, crop management, and community support.

## 🌱 Features

- **Dashboard**: Welcome screen with farm overview and quick actions
- **Crop Management**: Track your crops, growth stages, and health status
- **Market Prices**: Real-time crop market prices and trends
- **Community**: Connect with other farmers and agricultural experts
- **Weather Integration**: Get weather updates for better farming decisions
- **Pest Detection**: AI-powered pest identification (coming soon)

## 🚀 Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and build service
- **React Navigation**: Navigation library for screen transitions
- **React Native Paper**: Material Design components
- **Material Community Icons**: Beautiful iconography

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **Expo CLI** installed globally
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/KPR559/FarmBuddy-App.git
   cd FarmBuddy-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install Expo CLI globally** (if not already installed)
   ```bash
   npm install -g @expo/cli
   ```

## 🏃‍♂️ Running the App

### Development Mode

1. **Start the Expo development server**
   ```bash
   npm start
   # or
   expo start
   ```

2. **Run on Android**
   ```bash
   npm run android
   # or
   expo start --android
   ```

3. **Run on iOS** (macOS only)
   ```bash
   npm run ios
   # or
   expo start --ios
   ```

4. **Run on Web**
   ```bash
   npm run web
   # or
   expo start --web
   ```

### Using Physical Device

1. Install **Expo Go** app from:
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) (Android)
   - [Apple App Store](https://apps.apple.com/app/expo-go/id982107779) (iOS)

2. After running `npm start`, scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (will open in Expo Go)

## 📱 Testing

Run unit tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 🏗️ Building for Production

### Using EAS Build (Recommended)

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to your Expo account**
   ```bash
   eas login
   ```

3. **Configure the project**
   ```bash
   eas build:configure
   ```

4. **Build for Android**
   ```bash
   eas build --platform android
   ```

5. **Build for iOS**
   ```bash
   eas build --platform ios
   ```

## 📁 Project Structure

```
FarmBuddy/
├── .expo/                 # Expo configuration files
├── assets/                # Images, icons, and static assets
├── src/                   # Source code
│   ├── components/        # Reusable UI components
│   ├── constants/         # App constants (colors, themes)
│   │   ├── colors.js      # Color palette
│   │   └── theme.js       # Theme configuration
│   ├── navigation/        # Navigation configuration
│   │   └── AppNavigator.js # Main app navigator
│   └── screens/           # Screen components
│       ├── HomeScreen.js       # Dashboard screen
│       ├── CropsScreen.js      # Crop management screen
│       ├── MarketScreen.js     # Market prices screen
│       └── CommunityScreen.js  # Community forum screen
├── App.js                 # Root component
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🎨 Customization

### Colors
Edit `src/constants/colors.js` to customize the app's color scheme:
```javascript
export const COLORS = {
  primary: '#22A45D',      // Main green color
  secondary: '#4C8CF8',    // Secondary blue
  background: '#F5F7FA',   // Light background
  // ... other colors
};
```

### Adding New Screens
1. Create a new screen component in `src/screens/`
2. Import and add it to the navigator in `src/navigation/AppNavigator.js`

## 🔧 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx expo start --clear
   ```

2. **Node modules issues**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Android build issues**
   - Ensure Android Studio is properly configured
   - Check SDK versions in `android/build.gradle`

### Development Tips

- Use **Expo DevTools** for debugging
- Enable **Remote JS Debugging** for complex issues
- Use **Flipper** for advanced debugging
- Check **Metro bundler logs** for build errors

## 🚀 Next Steps

1. **Backend Integration**
   - Set up Firebase or custom API
   - Implement user authentication
   - Add real-time data syncing

2. **Feature Enhancement**
   - Weather API integration
   - AI-powered pest detection
   - Offline capabilities
   - Push notifications

3. **Testing & QA**
   - Unit testing with Jest
   - End-to-end testing with Detox
   - Performance optimization

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

For support, open an issue on GitHub.

## 🙏 Acknowledgments

- React Native community
- Expo team
- Agricultural domain experts
- Open source contributors

---

**Happy Farming! 🌾**
