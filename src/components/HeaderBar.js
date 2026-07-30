import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Appbar, Button, Avatar, Text, Badge } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { COLORS } from '../constants/colors';
import AIChatModal from './AIChatModal';

const HeaderBar = () => {
  const { t } = useTranslation();
  const [showAIChat, setShowAIChat] = useState(false);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    const langNames = { en: 'English', hi: 'Hindi', pa: 'Punjabi' };
    Alert.alert(
      'Language Changed',
      `Language switched to ${langNames[lang]}`,
      [{ text: 'OK' }]
    );
  };

  const handleNotifications = () => {
    Alert.alert(
      'Notifications',
      'Weather alerts, market updates, and government scheme notifications will appear here.',
      [{ text: 'OK' }]
    );
  };

  const handleProfile = () => {
    Alert.alert(
      'Profile',
      'Farmer profile, settings, and account management.',
      [{ text: 'OK' }]
    );
  };

  const handleVoiceAssistant = () => {
    setShowAIChat(true);
  };

  return (
    <>
      <Appbar.Header style={styles.header} elevated>
        <Appbar.Content 
          title={t('smart_crop_advisory')}
          titleStyle={styles.title}
        />
        <View style={styles.rightSection}>
          <TouchableOpacity style={styles.voiceButton} onPress={handleVoiceAssistant}>
            <MaterialCommunityIcons name="robot" size={16} color={COLORS.primary} />
            <Text style={styles.voiceText}>AI Assistant</Text>
          </TouchableOpacity>
          
          <View style={styles.languageButtons}>
            <Button 
              mode="outlined" 
              onPress={() => changeLanguage('en')}
              style={[styles.langButton, i18n.language === 'en' && styles.activeLangButton]}
              labelStyle={[styles.langButtonText, i18n.language === 'en' && styles.activeLangText]}
              compact
            >
              EN
            </Button>
            <Button 
              mode="outlined" 
              onPress={() => changeLanguage('hi')}
              style={[styles.langButton, i18n.language === 'hi' && styles.activeLangButton]}
              labelStyle={[styles.langButtonText, i18n.language === 'hi' && styles.activeLangText]}
              compact
            >
              हि
            </Button>
            <Button 
              mode="outlined" 
              onPress={() => changeLanguage('pa')}
              style={[styles.langButton, i18n.language === 'pa' && styles.activeLangButton]}
              labelStyle={[styles.langButtonText, i18n.language === 'pa' && styles.activeLangText]}
              compact
            >
              ਪੰ
            </Button>
          </View>
          
          <View style={styles.notificationContainer}>
            <Appbar.Action 
              icon="bell-outline" 
              onPress={handleNotifications}
              iconColor={COLORS.textSecondary}
            />
            <Badge style={styles.notificationBadge}>3</Badge>
          </View>
          
          <TouchableOpacity onPress={handleProfile}>
            <Avatar.Icon 
              size={36} 
              icon="account" 
              style={styles.avatar}
              color={COLORS.surface}
            />
          </TouchableOpacity>
        </View>
      </Appbar.Header>

      <AIChatModal 
        visible={showAIChat}
        onClose={() => setShowAIChat(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.surface,
    elevation: 4,
    paddingHorizontal: 8,
  },
  title: {
    fontWeight: 'bold',
    color: COLORS.text,
    fontSize: 18,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  voiceText: {
    marginLeft: 6,
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  langButton: {
    minWidth: 40,
    borderColor: COLORS.border,
  },
  activeLangButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  langButtonText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  activeLangText: {
    color: COLORS.surface,
  },
  notificationContainer: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.error,
  },
  avatar: {
    marginRight: 8,
    backgroundColor: COLORS.primary,
  },
});

export default HeaderBar;
