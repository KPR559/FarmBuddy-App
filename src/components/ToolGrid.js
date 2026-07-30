import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  ScrollView,
  Image
} from 'react-native';
import {
  Card,
  Text,
  Button,
  IconButton,
  Chip
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../constants/colors';
import GovernmentSchemesModal from '../screens/GovernmentSchemesScreen';
import MarketPricesModal from '../screens/MarketPricesModal';

const ToolGrid = () => {
  const { t } = useTranslation();

  const [showGovSchemes, setShowGovSchemes] = useState(false);
  const [showMarketPrices, setShowMarketPrices] = useState(false);
  const [showPestDetection, setShowPestDetection] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleToolPress = (toolName) => {
    switch(toolName) {
      case 'pest_detection':
        setShowPestDetection(true);
        break;
      case 'soil_health':
        Alert.alert(
          'Soil Health Analysis',
          'Soil analysis feature will help you:\n\n• Test soil pH levels\n• Check nutrient content\n• Get fertilizer recommendations',
          [
            { text: 'Cancel' },
            { text: 'Open Soil Health', onPress: () => console.log('Navigate to SoilHealthScreen') }
          ]
        );
        break;
      case 'market_prices':
        setShowMarketPrices(true);
        break;
      case 'gov_schemes':
        setShowGovSchemes(true);
        break;
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Permission to access camera roll is required!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      setSelectedImage(result.assets[0]);
      setAnalysisResult(null);
    }
  };

  const takePicture = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Permission to access camera is required!');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      setSelectedImage(result.assets[0]);
      setAnalysisResult(null);
    }
  };

  const analyzeImage = () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please select or capture an image first.');
      return;
    }
    setIsAnalyzing(true);
    setTimeout(() => {
      const mockResults = [
        {
          disease: 'Early Blight',
          confidence: '92%',
          severity: 'Moderate',
          treatment: 'Apply copper-based fungicide',
          description: 'Common fungal disease affecting tomato and potato plants',
          color: COLORS.warning
        },
        {
          disease: 'Aphid Infestation',
          confidence: '87%',
          severity: 'Low',
          treatment: 'Use neem oil spray',
          description: 'Small insects that feed on plant sap',
          color: COLORS.success
        },
        {
          disease: 'Leaf Spot',
          confidence: '78%',
          severity: 'High',
          treatment: 'Remove affected leaves and apply fungicide',
          description: 'Bacterial infection causing dark spots on leaves',
          color: COLORS.error
        }
      ];
      setAnalysisResult(mockResults);
      setIsAnalyzing(false);
    }, 3000);
  };

  const resetDetection = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  const tools = [
    {
      id: 'pest_detection',
      icon: 'bug-outline',
      color: COLORS.pestRed,
      title: t('pest_detection'),
      description: t('pest_detection_desc'),
    },
    {
      id: 'soil_health',
      icon: 'leaf',
      color: COLORS.soilGreen,
      title: t('soil_health'),
      description: t('soil_health_desc'),
    },
    {
      id: 'market_prices',
      icon: 'chart-line',
      color: COLORS.marketBlue,
      title: t('market_prices'),
      description: t('market_prices_desc'),
    },
    {
      id: 'gov_schemes',
      icon: 'file-certificate-outline',
      color: COLORS.govPurple,
      title: t('gov_schemes'),
      description: t('gov_schemes_desc'),
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="leaf" size={24} color={COLORS.primary} />
        <Text variant="titleLarge" style={styles.sectionTitle}>
          {t('smart_farming_tools')}
        </Text>
      </View>

      <View style={styles.grid}>
        {tools.map((tool, index) => (
          <TouchableOpacity
            key={index}
            style={styles.toolCard}
            onPress={() => handleToolPress(tool.id)}
            activeOpacity={0.8}
          >
            <Card style={styles.card} elevation={3}>
              <Card.Content style={styles.cardContent}>
                <View style={[styles.iconContainer, { backgroundColor: `${tool.color}20` }]}>
                  <MaterialCommunityIcons
                    name={tool.icon}
                    size={28}
                    color={tool.color}
                  />
                </View>
                <Text variant="titleMedium" style={styles.toolTitle}>
                  {tool.title}
                </Text>
                <Text variant="bodySmall" style={styles.toolDescription}>
                  {tool.description}
                </Text>
                <Button
                  mode="contained"
                  style={styles.openButton}
                  labelStyle={styles.buttonLabel}
                  onPress={() => handleToolPress(tool.id)}
                  contentStyle={styles.buttonContent}
                >
                  {t('open_tool')}
                </Button>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        ))}
      </View>

      <GovernmentSchemesModal
        visible={showGovSchemes}
        onClose={() => setShowGovSchemes(false)}
      />

      <MarketPricesModal
        visible={showMarketPrices}
        onClose={() => setShowMarketPrices(false)}
      />

      <Modal
        visible={showPestDetection}
        animationType="slide"
        onRequestClose={() => {
          setShowPestDetection(false);
          resetDetection();
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View style={styles.titleRow}>
              <MaterialCommunityIcons
                name="bug-outline"
                size={28}
                color={COLORS.pestRed}
              />
              <View style={styles.titleText}>
                <Text variant="headlineSmall" style={styles.pageTitle}>
                  Pest & Disease Detection
                </Text>
                <Text variant="bodyMedium" style={styles.pageSubtitle}>
                  Upload crop images for AI-powered analysis
                </Text>
              </View>
              <IconButton
                icon="close"
                size={24}
                onPress={() => {
                  setShowPestDetection(false);
                  resetDetection();
                }}
                style={styles.closeButton}
              />
            </View>
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            <View style={styles.detectionContainer}>
              <Card style={styles.uploadCard}>
                <Card.Content>
                  {selectedImage ? (
                    <View style={styles.imageContainer}>
                      <Image source={{ uri: selectedImage.uri }} style={styles.selectedImage} />
                      <View style={styles.imageActions}>
                        <Button mode="outlined" onPress={resetDetection} style={styles.changeImageButton}>
                          Change Image
                        </Button>
                        <Button
                          mode="contained"
                          onPress={analyzeImage}
                          loading={isAnalyzing}
                          disabled={isAnalyzing}
                          style={styles.analyzeButton}
                        >
                          {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
                        </Button>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.uploadArea}>
                      <MaterialCommunityIcons name="cloud-upload-outline" size={48} color={COLORS.textSecondary} />
                      <Text variant="bodyMedium" style={styles.uploadText}>
                        Upload a clear image of affected crop leaves or plants
                      </Text>
                      <View style={styles.uploadButtons}>
                        <Button
                          mode="contained"
                          onPress={pickImage}
                          style={styles.chooseButton}
                          icon="image"
                        >
                          Choose Image
                        </Button>
                        <Button
                          mode="outlined"
                          onPress={takePicture}
                          style={styles.cameraButton}
                          icon="camera"
                        >
                          Take Photo
                        </Button>
                      </View>
                    </View>
                  )}
                </Card.Content>
              </Card>

              <Card style={styles.resultsCard}>
                <Card.Content>
                  <View style={styles.resultsHeader}>
                    <MaterialCommunityIcons name="magnify" size={24} color={COLORS.primary} />
                    <Text variant="titleMedium" style={styles.resultsTitle}>
                      Analysis Results
                    </Text>
                  </View>

                  {isAnalyzing ? (
                    <View style={styles.analyzingContainer}>
                      <Text variant="bodyMedium" style={styles.analyzingText}>
                        AI is analyzing your crop image...
                      </Text>
                    </View>
                  ) : analysisResult ? (
                    <View style={styles.resultsList}>
                      {analysisResult.map((result, index) => (
                        <Card key={index} style={[styles.resultCard, { borderLeftColor: result.color, borderLeftWidth: 4 }]}>
                          <Card.Content>
                            <View style={styles.resultHeader}>
                              <Text variant="titleMedium" style={styles.diseaseName}>
                                {result.disease}
                              </Text>
                              <Chip style={[styles.confidenceChip, { backgroundColor: result.color + '20' }]}>
                                <Text style={[styles.confidenceText, { color: result.color }]}>
                                  {result.confidence}
                                </Text>
                              </Chip>
                            </View>
                            <Text variant="bodyMedium" style={styles.diseaseDescription}>
                              {result.description}
                            </Text>
                            <View style={styles.resultDetails}>
                              <View style={styles.resultDetailRow}>
                                <Text variant="bodySmall" style={styles.resultLabel}>Severity:</Text>
                                <Text variant="bodySmall" style={[styles.resultValue, { color: result.color }]}>
                                  {result.severity}
                                </Text>
                              </View>
                              <View style={styles.resultDetailRow}>
                                <Text variant="bodySmall" style={styles.resultLabel}>Treatment:</Text>
                                <Text variant="bodySmall" style={styles.resultValue}>
                                  {result.treatment}
                                </Text>
                              </View>
                            </View>
                          </Card.Content>
                        </Card>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.noResultsContainer}>
                      <Text variant="bodyMedium" style={styles.noResultsText}>
                        Upload and analyze an image to see results
                      </Text>
                    </View>
                  )}
                </Card.Content>
              </Card>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Text variant="bodySmall" style={styles.footerText}>
              Powered by AI
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  toolCard: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    minHeight: 180,
  },
  cardContent: {
    alignItems: 'flex-start',
    padding: 20,
    height: '100%',
    justifyContent: 'space-between',
  },
  iconContainer: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  toolTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: COLORS.text,
    fontSize: 16,
  },
  toolDescription: {
    color: COLORS.textSecondary,
    marginBottom: 16,
    lineHeight: 18,
    minHeight: 36,
    flex: 1,
  },
  openButton: {
    backgroundColor: COLORS.dark,
    borderRadius: 8,
    width: '100%',
    marginTop: 'auto',
  },
  buttonContent: {
    paddingVertical: 4,
  },
  buttonLabel: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  modalHeader: {
    backgroundColor: COLORS.surface,
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    marginLeft: 16,
    flex: 1,
  },
  pageTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  pageSubtitle: {
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  closeButton: {
    margin: 0,
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  detectionContainer: {
    gap: 16,
  },
  uploadCard: {
    borderRadius: 16,
    elevation: 2,
  },
  imageContainer: {
    alignItems: 'center',
  },
  selectedImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 16,
  },
  imageActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  changeImageButton: {
    flex: 1,
  },
  analyzeButton: {
    flex: 1,
  },
  uploadArea: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  uploadText: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginVertical: 16,
  },
  uploadButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  chooseButton: {
    flex: 1,
  },
  cameraButton: {
    flex: 1,
  },
  resultsCard: {
    borderRadius: 16,
    elevation: 2,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultsTitle: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  analyzingContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  analyzingText: {
    color: COLORS.textSecondary,
    marginTop: 12,
  },
  resultsList: {
    gap: 12,
  },
  resultCard: {
    borderRadius: 12,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  diseaseName: {
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  confidenceChip: {
    height: 28,
  },
  confidenceText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  diseaseDescription: {
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  resultDetails: {
    gap: 4,
  },
  resultDetailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  resultLabel: {
    color: COLORS.textSecondary,
    width: 75,
    fontWeight: '500',
  },
  resultValue: {
    color: COLORS.text,
    flex: 1,
  },
  noResultsContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  noResultsText: {
    color: COLORS.textSecondary,
  },
  footer: {
    backgroundColor: COLORS.surface,
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: {
    color: COLORS.textSecondary,
  },
});

export default ToolGrid;
