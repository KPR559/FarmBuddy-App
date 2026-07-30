import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import {
  ActivityIndicator,
  Avatar,
  Card,
  FAB,
  IconButton,
  Text
} from 'react-native-paper';
import { COLORS } from '../constants/colors';
import { getAIResponse, getContextualResponse } from '../services/geminiService';
import { startListening, stopListening } from '../services/speechService';
import { speakText, stopSpeech } from '../services/voiceService';

const AIChatModal = ({ visible, onClose, initialPrompt = '', imageContext = null }) => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "🙏 नमस्ते! मैं FarmBuddy हूँ। Hello! I'm FarmBuddy, your intelligent farming assistant. How can I help you today?\n\nYou can ask me in Hindi or English about:\n🌾 Crops & Farming\n🐛 Pest Control\n💰 Market Prices\n🌦️ Weather Advice\n🏛️ Government Schemes",
      isAI: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speechLanguage, setSpeechLanguage] = useState('hi-IN');
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);
  const scrollViewRef = useRef(null);
  const recordingAnimation = useRef(new Animated.Value(0)).current;

  const quickQuestions = [
    { 
      id: 1, 
      text: "Weather advice for crops", 
      icon: "weather-cloudy", 
      hindi: "फसल के लिए मौसम सलाह",
      category: "weather"
    },
    { 
      id: 2, 
      text: "Pest control solutions", 
      icon: "bug", 
      hindi: "कीट नियंत्रण समाधान",
      category: "pest"
    },
    { 
      id: 3, 
      text: "Market price trends", 
      icon: "trending-up", 
      hindi: "बाजार भाव जानकारी",
      category: "market"
    },
    { 
      id: 4, 
      text: "Government schemes", 
      icon: "file-certificate", 
      hindi: "सरकारी योजनाएं",
      category: "scheme"
    },
    { 
      id: 5, 
      text: "Soil health tips", 
      icon: "leaf", 
      hindi: "मिट्टी स्वास्थ्य सुझाव",
      category: "soil"
    },
    { 
      id: 6, 
      text: "Crop planning advice", 
      icon: "calendar", 
      hindi: "फसल योजना सलाह",
      category: "crop"
    }
  ];

  useEffect(() => {
    if (visible && initialPrompt) {
      setInputText(initialPrompt);
      setShowQuickQuestions(false);
    }
  }, [visible, initialPrompt]);

  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(recordingAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(recordingAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      recordingAnimation.stopAnimation();
      recordingAnimation.setValue(0);
    }
  }, [isRecording]);

  const sendMessage = async (messageText = inputText) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      isAI: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    setShowQuickQuestions(false);

    try {
      let aiResponse;
      if (imageContext) {
        aiResponse = await getContextualResponse(messageText, imageContext);
      } else {
        aiResponse = await getAIResponse(messageText);
      }

      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        isAI: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      
      // Auto-speak AI response in selected language
      setTimeout(() => {
        handleSpeakMessage(aiResponse);
      }, 500);

    } catch (error) {
      console.error('AI Error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "मुझे खुशी होगी आपकी मदद करने में, लेकिन अभी कनेक्शन में समस्या है। I'd be happy to help you, but there's a connection issue right now. Please try again.",
        isAI: true,
        isError: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleSpeakMessage = async (text) => {
    if (isSpeaking) {
      await handleStopSpeech();
      return;
    }

    try {
      setIsSpeaking(true);
      await speakText(text, speechLanguage);
    } catch (error) {
      console.error('Speech error:', error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleStopSpeech = async () => {
    try {
      await stopSpeech();
      setIsSpeaking(false);
    } catch (error) {
      console.error('Stop speech error:', error);
    }
  };

  const handleStartVoiceInput = async () => {
    if (isRecording) {
      await handleStopVoiceInput();
      return;
    }

    try {
      setIsRecording(true);
      
      const success = await startListening(
        (result) => {
          setInputText(result);
          setIsRecording(false);
          // Auto-send the recognized text after a short delay
          setTimeout(() => {
            sendMessage(result);
          }, 800);
        },
        (error) => {
          console.error('Speech recognition error:', error);
          setIsRecording(false);
          Alert.alert(
            'Voice Recognition', 
            'Could not understand speech clearly. Please try speaking again clearly.',
            [{ text: 'OK' }]
          );
        }
      );

      if (!success) {
        setIsRecording(false);
      }
    } catch (error) {
      console.error('Voice input error:', error);
      setIsRecording(false);
    }
  };

  const handleStopVoiceInput = async () => {
    try {
      await stopListening();
      setIsRecording(false);
    } catch (error) {
      console.error('Stop voice input error:', error);
    }
  };

  const handleQuickQuestion = (question) => {
    const text = speechLanguage === 'hi-IN' ? question.hindi : question.text;
    sendMessage(text);
  };

  const clearChat = () => {
    Alert.alert(
      'Clear Chat',
      'Are you sure you want to clear all messages?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          onPress: () => {
            setMessages([{
              id: 1,
              text: "Chat cleared! 🧹 How can I help you with your farming needs?\n\nचैट साफ हो गया! आपकी खेती की जरूरतों में मैं कैसे मदद कर सकता हूँ?",
              isAI: true,
              timestamp: new Date()
            }]);
            setShowQuickQuestions(true);
          }
        }
      ]
    );
  };

  const toggleLanguage = () => {
    const newLang = speechLanguage === 'hi-IN' ? 'en-IN' : 'hi-IN';
    setSpeechLanguage(newLang);
    Alert.alert(
      'Voice Language Changed',
      `Voice responses will now be in ${newLang === 'hi-IN' ? 'Hindi (हिंदी)' : 'English'}`,
      [{ text: 'OK' }]
    );
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleClose = () => {
    handleStopSpeech();
    handleStopVoiceInput();
    setInputText('');
    setShowQuickQuestions(true);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Avatar.Icon 
              size={44} 
              icon="robot" 
              style={styles.aiAvatar}
              color={COLORS.surface}
            />
            <View style={styles.titleText}>
              <Text variant="headlineSmall" style={styles.pageTitle}>
                FarmBuddy AI Assistant
              </Text>
                <Text variant="bodyMedium" style={styles.pageSubtitle}>
                  Voice-Enabled • Smart Farming Expert
                </Text>
            </View>
            <TouchableOpacity style={styles.languageToggle} onPress={toggleLanguage}>
              <MaterialCommunityIcons name="translate" size={16} color={COLORS.surface} />
              <Text style={styles.languageToggleText}>
                {speechLanguage === 'hi-IN' ? 'हिं' : 'EN'}
              </Text>
            </TouchableOpacity>
            <IconButton
              icon="broom"
              size={20}
              onPress={clearChat}
              style={styles.headerButton}
            />
            <IconButton
              icon="close"
              size={24}
              onPress={handleClose}
              style={styles.headerButton}
            />
          </View>
        </View>

        {/* Voice Controls */}
        <View style={styles.voiceControls}>
          <TouchableOpacity 
            style={[styles.voiceControlButton, isSpeaking && styles.voiceControlActive]}
            onPress={isSpeaking ? handleStopSpeech : null}
          >
            <MaterialCommunityIcons 
              name={isSpeaking ? "volume-high" : "volume-medium"} 
              size={18} 
              color={isSpeaking ? COLORS.surface : COLORS.primary} 
            />
            <Text style={[styles.voiceControlText, isSpeaking && styles.voiceControlTextActive]}>
              {isSpeaking ? 'Speaking...' : 'Text-to-Speech'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.voiceControlButton, isRecording && styles.voiceControlRecording]}
            onPress={handleStartVoiceInput}
          >
            <Animated.View style={{opacity: isRecording ? recordingAnimation : 1}}>
              <MaterialCommunityIcons 
                name={isRecording ? "microphone" : "microphone-outline"} 
                size={18} 
                color={isRecording ? COLORS.surface : COLORS.error} 
              />
            </Animated.View>
            <Text style={[styles.voiceControlText, isRecording && styles.voiceControlTextActive]}>
              {isRecording ? 'Listening...' : 'Voice Input'}
            </Text>
          </TouchableOpacity>

          <View style={styles.languageIndicator}>
            <Text style={styles.languageIndicatorText}>
              Voice: {speechLanguage === 'hi-IN' ? 'हिंदी' : 'English'}
            </Text>
          </View>
        </View>

        {/* Messages */}
        <ScrollView 
          ref={scrollViewRef}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map((message) => (
            <View key={message.id} style={styles.messageContainer}>
              <View style={[
                styles.messageBubble,
                message.isAI ? styles.aiMessage : styles.userMessage,
                message.isError && styles.errorMessage
              ]}>
                <Text style={[
                  styles.messageText,
                  message.isAI ? styles.aiMessageText : styles.userMessageText
                ]}>
                  {message.text}
                </Text>
                <View style={styles.messageActions}>
                  <Text style={[
                    styles.timestamp,
                    message.isAI ? styles.aiTimestamp : styles.userTimestamp
                  ]}>
                    {formatTime(message.timestamp)}
                  </Text>
                  {message.isAI && !message.isError && (
                    <TouchableOpacity 
                      onPress={() => handleSpeakMessage(message.text)}
                      style={styles.speakButton}
                    >
                      <MaterialCommunityIcons 
                        name={isSpeaking ? "volume-high" : "volume-medium"} 
                        size={16} 
                        color={COLORS.primary} 
                      />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          ))}

          {isLoading && (
            <View style={styles.loadingContainer}>
              <View style={styles.loadingBubble}>
                <ActivityIndicator size="small" color={COLORS.primary} />
                <Text style={styles.loadingText}>
                  FarmBuddy is analyzing your question...
                </Text>
              </View>
            </View>
          )}

          {/* Quick Questions */}
          {showQuickQuestions && (
            <View style={styles.quickQuestionsContainer}>
              <Text style={styles.quickQuestionsTitle}>
                🎯 Quick Voice Commands (त्वरित आदेश):
              </Text>
              <View style={styles.quickQuestionsGrid}>
                {quickQuestions.map((question) => (
                  <TouchableOpacity
                    key={question.id}
                    style={styles.quickQuestionButton}
                    onPress={() => handleQuickQuestion(question)}
                  >
                    <MaterialCommunityIcons 
                      name={question.icon} 
                      size={18} 
                      color={COLORS.primary} 
                    />
                    <Text style={styles.quickQuestionText}>
                      {speechLanguage === 'hi-IN' ? question.hindi : question.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <Card style={styles.tipsCard}>
                <Card.Content style={styles.tipsContent}>
                  <Text style={styles.tipsTitle}>💡 Voice Tips:</Text>
                  <Text style={styles.tipsText}>
                    • Speak clearly in Hindi or English{'\n'}
                    • Ask about "गेहूं की कीट समस्या" or "wheat pest problem"{'\n'}
                    • Try "आज का मौसम" or "today's weather"{'\n'}
                    • Say "सरकारी योजना" or "government schemes"
                  </Text>
                </Card.Content>
              </Card>
            </View>
          )}
        </ScrollView>

        {/* Recording Indicator */}
        {isRecording && (
          <View style={styles.recordingOverlay}>
            <View style={styles.recordingModal}>
              <Animated.View style={[styles.recordingIcon, {transform: [{scale: recordingAnimation.interpolate({inputRange: [0, 1], outputRange: [1, 1.2]})}]}]}>
                <MaterialCommunityIcons name="microphone" size={40} color={COLORS.surface} />
              </Animated.View>
              <Text style={styles.recordingTitle}>🎤 Listening...</Text>
              <Text style={styles.recordingSubtitle}>
                Speak your farming question in {speechLanguage === 'hi-IN' ? 'Hindi' : 'English'}
              </Text>
              <TouchableOpacity style={styles.stopRecordingButton} onPress={handleStopVoiceInput}>
                <Text style={styles.stopRecordingText}>Stop</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Input Section */}
        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.textInput}
              placeholder={speechLanguage === 'hi-IN' ? "खेती के बारे में पूछें..." : "Ask about farming..."}
              placeholderTextColor={COLORS.textSecondary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
              editable={!isLoading && !isRecording}
              onSubmitEditing={() => sendMessage()}
              returnKeyType="send"
            />
            <TouchableOpacity
              style={[styles.sendButton, (!inputText.trim() || isLoading) && styles.sendButtonDisabled]}
              onPress={() => sendMessage()}
              disabled={!inputText.trim() || isLoading}
            >
              <MaterialCommunityIcons 
                name="send" 
                size={24} 
                color={(!inputText.trim() || isLoading) ? COLORS.textSecondary : COLORS.surface} 
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.inputHint}>
            🎤 Voice Commands • 🔊 Auto Speech • AI Powered by Google Gemini
          </Text>
        </View>

        {/* Floating Voice Button */}
        <FAB
          style={[styles.voiceFAB, isRecording && styles.voiceFABRecording]}
          icon={isRecording ? "microphone" : "microphone-outline"}
          onPress={handleStartVoiceInput}
          color={isRecording ? COLORS.surface : COLORS.primary}
          animated={true}
        />
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.surface,
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    elevation: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiAvatar: {
    backgroundColor: COLORS.primary,
    elevation: 2,
  },
  titleText: {
    marginLeft: 12,
    flex: 1,
  },
  pageTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  pageSubtitle: {
    color: COLORS.textSecondary,
    marginTop: 2,
    fontSize: 12,
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
  },
  languageToggleText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  headerButton: {
    margin: 0,
    backgroundColor: COLORS.background,
  },
  voiceControls: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: 'center',
  },
  voiceControlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  voiceControlActive: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  voiceControlRecording: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },
  voiceControlText: {
    marginLeft: 4,
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  voiceControlTextActive: {
    color: COLORS.surface,
  },
  languageIndicator: {
    marginLeft: 'auto',
    backgroundColor: COLORS.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  languageIndicatorText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageContainer: {
    marginBottom: 16,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 14,
    borderRadius: 18,
    elevation: 1,
  },
  aiMessage: {
    backgroundColor: COLORS.surface,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  userMessage: {
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
  },
  errorMessage: {
    backgroundColor: COLORS.error + '15',
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 6,
  },
  aiMessageText: {
    color: COLORS.text,
  },
  userMessageText: {
    color: COLORS.surface,
  },
  messageActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  timestamp: {
    fontSize: 11,
    opacity: 0.7,
  },
  aiTimestamp: {
    color: COLORS.textSecondary,
  },
  userTimestamp: {
    color: COLORS.surface,
  },
  speakButton: {
    padding: 4,
    borderRadius: 8,
  },
  loadingContainer: {
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 18,
    borderBottomLeftRadius: 6,
    elevation: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  loadingText: {
    marginLeft: 8,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    fontSize: 14,
  },
  quickQuestionsContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  quickQuestionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
  quickQuestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  quickQuestionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
    marginBottom: 8,
    elevation: 1,
  },
  quickQuestionText: {
    marginLeft: 6,
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
  },
  tipsCard: {
    backgroundColor: COLORS.primary + '10',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  tipsContent: {
    padding: 12,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  recordingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  recordingModal: {
    backgroundColor: COLORS.surface,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 10,
    minWidth: 280,
  },
  recordingIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.error,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  recordingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  recordingSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  stopRecordingButton: {
    backgroundColor: COLORS.error,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  stopRecordingText: {
    color: COLORS.surface,
    fontWeight: 'bold',
    fontSize: 16,
  },
  inputContainer: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  textInput: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 15,
    maxHeight: 120,
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.textSecondary,
  },
  inputHint: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  voiceFAB: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: COLORS.background,
    elevation: 6,
  },
  voiceFABRecording: {
    backgroundColor: COLORS.error,
  },
});

export default AIChatModal;
