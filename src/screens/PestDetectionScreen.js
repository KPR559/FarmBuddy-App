import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Avatar,
  ProgressBar,
  Chip
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../constants/colors';
import MockDataService from '../services/MockDataService';

const PestDetectionScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Camera roll permission is needed to select images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setAnalysisResult(null);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Camera permission is needed to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setAnalysisResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const result = await MockDataService.analyzePestImage(selectedImage);
      setAnalysisResult(result);
    } catch (error) {
      Alert.alert('Error', 'Failed to analyze image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high': return COLORS.error;
      case 'medium': return COLORS.warning;
      case 'low': return COLORS.success;
      default: return COLORS.textSecondary;
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return COLORS.success;
    if (confidence >= 75) return COLORS.warning;
    return COLORS.error;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Avatar.Icon
          size={60}
          icon="bug-outline"
          style={styles.headerIcon}
          color={COLORS.surface}
        />
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Pest Detection
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          कीट का पता लगाना • Identify crop pests instantly
        </Text>
      </View>

      {!selectedImage && (
        <Card style={styles.uploadCard}>
          <Card.Content style={styles.uploadContent}>
            <MaterialCommunityIcons
              name="cloud-upload-outline"
              size={64}
              color={COLORS.primary}
            />
            <Text variant="titleMedium" style={styles.uploadTitle}>
              Upload or Capture a Photo
            </Text>
            <Text variant="bodySmall" style={styles.uploadSubtitle}>
              Take a photo of the affected crop or pest
            </Text>
            <View style={styles.uploadButtons}>
              <Button
                mode="contained"
                onPress={takePhoto}
                icon="camera"
                style={styles.uploadButton}
                buttonColor={COLORS.secondary}
              >
                Take Photo
              </Button>
              <Button
                mode="outlined"
                onPress={pickImage}
                icon="image"
                style={styles.uploadButton}
                textColor={COLORS.primary}
              >
                Choose from Gallery
              </Button>
            </View>
          </Card.Content>
        </Card>
      )}

      {selectedImage && (
        <Card style={styles.previewCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.previewTitle}>
              Selected Image
            </Text>
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
            <View style={styles.previewActions}>
              <Button
                mode="outlined"
                onPress={resetAnalysis}
                icon="close"
                textColor={COLORS.textSecondary}
              >
                Remove
              </Button>
              <Button
                mode="contained"
                onPress={analyzeImage}
                loading={isAnalyzing}
                icon="magnify-scan"
                disabled={isAnalyzing}
              >
                {isAnalyzing ? 'Analyzing...' : 'Detect Pest'}
              </Button>
            </View>
          </Card.Content>
        </Card>
      )}

      {analysisResult && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <View style={styles.resultHeader}>
              <Text variant="titleLarge" style={styles.resultTitle}>
                Analysis Results
              </Text>
              <Chip
                style={[styles.severityChip, { backgroundColor: getSeverityColor(analysisResult.severity) + '20' }]}
                textStyle={{ color: getSeverityColor(analysisResult.severity), fontWeight: 'bold' }}
              >
                {analysisResult.severity}
              </Chip>
            </View>

            <Text variant="headlineSmall" style={styles.pestName}>
              {analysisResult.pest_name}
            </Text>

            <View style={styles.confidenceRow}>
              <Text variant="bodyMedium" style={styles.confidenceLabel}>
                Detection Confidence
              </Text>
              <Text variant="bodyMedium" style={[styles.confidenceValue, { color: getConfidenceColor(analysisResult.confidence) }]}>
                {analysisResult.confidence}%
              </Text>
            </View>
            <ProgressBar
              progress={analysisResult.confidence / 100}
              style={styles.confidenceBar}
              color={getConfidenceColor(analysisResult.confidence)}
            />

            <View style={styles.section}>
              <MaterialCommunityIcons name="medical-bottle" size={20} color={COLORS.secondary} />
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Treatment
              </Text>
            </View>
            <Text variant="bodyMedium" style={styles.sectionText}>
              {analysisResult.treatment}
            </Text>

            <View style={styles.section}>
              <MaterialCommunityIcons name="shield-check" size={20} color={COLORS.primary} />
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Prevention
              </Text>
            </View>
            <Text variant="bodyMedium" style={styles.sectionText}>
              {analysisResult.prevention}
            </Text>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.pestRed,
  },
  headerIcon: {
    backgroundColor: COLORS.pestRed,
    marginBottom: 10,
  },
  headerTitle: {
    color: COLORS.surface,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: COLORS.surface,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: 5,
  },
  uploadCard: {
    margin: 16,
    elevation: 4,
  },
  uploadContent: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  uploadTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  uploadSubtitle: {
    color: COLORS.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  uploadButtons: {
    width: '100%',
    gap: 12,
  },
  uploadButton: {
    borderRadius: 8,
  },
  previewCard: {
    margin: 16,
    elevation: 4,
  },
  previewTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  previewImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 16,
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultCard: {
    margin: 16,
    marginTop: 0,
    elevation: 4,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  severityChip: {
    borderRadius: 12,
  },
  pestName: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  confidenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  confidenceLabel: {
    color: COLORS.textSecondary,
  },
  confidenceValue: {
    fontWeight: 'bold',
  },
  confidenceBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 20,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  sectionText: {
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
});

export default PestDetectionScreen;
