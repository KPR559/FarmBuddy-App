import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import HeaderBar from '../components/HeaderBar';
import WelcomeBanner from '../components/WelcomeBanner';
import ToolGrid from '../components/ToolGrid';
import { COLORS } from '../constants/colors';

const HomeScreen = () => {
  return (
    <>
      <StatusBar style="dark" />
      <HeaderBar />
      <ScrollView style={styles.container}>
        <WelcomeBanner farmArea={5.2} />
        <ToolGrid />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default HomeScreen;