import * as Speech from 'expo-speech';
import { Alert } from 'react-native';

// Text-to-Speech Service
export const speakText = async (text, language = 'hi-IN') => {
  try {
    // Stop any current speech
    await Speech.stop();
    
    // Clean text for better speech
    const cleanText = text
      .replace(/[🌾🐛📈🌦️🌱🏛️💰⭐✅❌]/g, '') // Remove emojis
      .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold markdown
      .replace(/\n/g, ' ') // Replace newlines with spaces
      .trim();
    
    const speechOptions = {
      language: language, // 'hi-IN' for Hindi, 'en-IN' for English
      pitch: 1.0,
      rate: 0.8, // Slightly slower for better understanding
      voice: language === 'hi-IN' ? 'hi-IN' : 'en-IN',
    };
    
    await Speech.speak(cleanText, speechOptions);
    
    return true;
  } catch (error) {
    console.error('Speech Error:', error);
    Alert.alert('Speech Error', 'Unable to speak text. Please check device settings.');
    return false;
  }
};

// Stop current speech
export const stopSpeech = async () => {
  try {
    await Speech.stop();
    return true;
  } catch (error) {
    console.error('Stop Speech Error:', error);
    return false;
  }
};

// Check if speech is available
export const isSpeechAvailable = () => {
  return Speech.isSpeakingAsync !== undefined;
};

// Get available voices
export const getAvailableVoices = async () => {
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    return voices.filter(voice => 
      voice.language.includes('hi') || 
      voice.language.includes('en')
    );
  } catch (error) {
    console.error('Voices Error:', error);
    return [];
  }
};
