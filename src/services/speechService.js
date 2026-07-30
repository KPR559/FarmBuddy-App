import { Alert, Platform } from 'react-native';
import { Audio } from 'expo-av';

// Mock Speech Recognition for development
// Note: Real speech recognition requires platform-specific implementation

let isRecording = false;
let recording = null;

export const requestMicrophonePermission = async () => {
  try {
    const permission = await Audio.requestPermissionsAsync();
    if (permission.status !== 'granted') {
      Alert.alert(
        'Microphone Permission Required',
        'Please enable microphone access to use voice features.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error('Microphone permission error:', error);
    return false;
  }
};

export const startListening = async (onResult, onError) => {
  try {
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) {
      onError('Microphone permission denied');
      return false;
    }

    // Configure audio mode
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    // For development - simulate speech recognition
    setTimeout(() => {
      const mockResults = [
        "मेरी गेहूं की फसल में कीड़े लग गए हैं",
        "What is the current wheat price?",
        "How to control pests in cotton crop?",
        "PM-KISAN scheme की जानकारी चाहिए",
        "Weather forecast for farming"
      ];
      
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      onResult(randomResult);
    }, 3000);

    isRecording = true;
    return true;

  } catch (error) {
    console.error('Speech recognition error:', error);
    onError('Speech recognition failed');
    return false;
  }
};

export const stopListening = async () => {
  try {
    isRecording = false;
    
    if (recording) {
      await recording.stopAndUnloadAsync();
      recording = null;
    }
    
    return true;
  } catch (error) {
    console.error('Stop listening error:', error);
    return false;
  }
};

export const isListening = () => {
  return isRecording;
};
