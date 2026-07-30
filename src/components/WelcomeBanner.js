import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, Button, TextInput } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../constants/colors';
import AIChatModal from './AIChatModal';

const WelcomeBanner = ({ farmArea = 5.2 }) => {
  const { t } = useTranslation();
  const [question, setQuestion] = useState('');
  const [showAIChat, setShowAIChat] = useState(false);

  const handleVoiceAssistant = () => {
    setShowAIChat(true);
  };

  const handleQuestionSubmit = () => {
    if (question.trim()) {
      setShowAIChat(true);
      // The question will be passed as initial prompt to the AI chat
    } else {
      setShowAIChat(true);
    }
  };

  const handleTextInputSubmit = () => {
    if (question.trim()) {
      setShowAIChat(true);
    }
  };

  return (
    <>
      <Card style={styles.banner} elevation={4}>
        <Card.Content style={styles.content}>
          <View style={styles.leftSection}>
            <Text variant="headlineMedium" style={styles.greeting}>
              {t('greeting')} {t('welcome')}
            </Text>
            <Text variant="bodyLarge" style={styles.description}>
              {t('ai_farming_assistant')}
            </Text>
            
            <View style={styles.inputSection}>
              <TouchableOpacity onPress={handleVoiceAssistant}>
                <Button 
                  mode="contained" 
                  style={styles.voiceButton}
                  icon="robot"
                  labelStyle={styles.voiceButtonText}
                  onPress={handleVoiceAssistant}
                >
                  AI Assistant (हिंदी/English)
                </Button>
              </TouchableOpacity>
              
              <View style={styles.textInputContainer}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Ask about crops, weather, pests, market prices..."
                  mode="outlined"
                  dense
                  value={question}
                  onChangeText={setQuestion}
                  outlineColor={COLORS.surface}
                  activeOutlineColor={COLORS.surface}
                  textColor={COLORS.text}
                  placeholderTextColor={COLORS.textSecondary}
                  onSubmitEditing={handleTextInputSubmit}
                  returnKeyType="send"
                  right={
                    <TextInput.Icon 
                      icon="send" 
                      onPress={handleQuestionSubmit}
                      iconColor={question.trim() ? COLORS.primary : COLORS.textSecondary}
                    />
                  }
                />
              </View>
            </View>
          </View>
          
          <View style={styles.rightSection}>
            <Text variant="displaySmall" style={styles.farmAreaNumber}>
              {farmArea} ha
            </Text>
            <Text variant="bodyLarge" style={styles.farmAreaLabel}>
              {t('total_farm_area')}
            </Text>
          </View>
        </Card.Content>
      </Card>

      <AIChatModal 
        visible={showAIChat}
        onClose={() => {
          setShowAIChat(false);
          setQuestion('');
        }}
        initialPrompt={question}
      />
    </>
  );
};

const styles = StyleSheet.create({
  banner: {
    margin: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 24,
  },
  leftSection: {
    flex: 1,
    marginRight: 20,
  },
  greeting: {
    color: COLORS.surface,
    fontWeight: 'bold',
    marginBottom: 8,
    fontSize: 24,
  },
  description: {
    color: COLORS.surface,
    opacity: 0.95,
    marginBottom: 20,
    lineHeight: 24,
  },
  inputSection: {
    gap: 12,
  },
  voiceButton: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    alignSelf: 'flex-start',
    elevation: 2,
  },
  voiceButtonText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  textInputContainer: {
    marginTop: 8,
  },
  textInput: {
    backgroundColor: COLORS.surface,
    fontSize: 14,
    borderRadius: 12,
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 120,
  },
  farmAreaNumber: {
    color: COLORS.surface,
    fontWeight: 'bold',
    fontSize: 36,
  },
  farmAreaLabel: {
    color: COLORS.surface,
    opacity: 0.9,
    textAlign: 'right',
    fontSize: 14,
    marginTop: 4,
  },
});

export default WelcomeBanner;
