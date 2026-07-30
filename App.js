import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { I18nextProvider } from 'react-i18next';
import i18n from './src/i18n';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/constants/colors';

const theme = {
  colors: {
    primary: COLORS.primary,
    accent: COLORS.secondary,
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.text,
  },
};

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <PaperProvider theme={theme}>
        <StatusBar style="light" backgroundColor={COLORS.primary} />
        <AppNavigator />
      </PaperProvider>
    </I18nextProvider>
  );
}
