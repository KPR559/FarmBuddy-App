import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';
import {
  Text,
  Card,
  TextInput,
  Button,
  Avatar,
  ProgressBar
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const SoilHealthScreen = ({ navigation }) => {
  const [soilData, setSoilData] = useState({
    ph: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    organicMatter: '',
    moisture: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const updateSoilData = (field, value) => {
    setSoilData(prev => ({ ...prev, [field]: value }));
  };

  const validateInputs = () => {
    if (!soilData.ph || !soilData.nitrogen) {
      Alert.alert('Error', 'Please enter pH and Nitrogen values at minimum');
      return false;
    }
    const ph = parseFloat(soilData.ph);
    if (ph < 0 || ph > 14) {
      Alert.alert('Error', 'pH value must be between 0 and 14');
      return false;
    }
    return true;
  };

  const analyzeSoil = () => {
    if (!validateInputs()) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      const result = performSoilAnalysis(soilData);
      setAnalysis(result);
      setIsAnalyzing(false);
    }, 2000);
  };

  const getScoreColor = (score) => {
    if (score >= 70) return COLORS.success;
    if (score >= 50) return COLORS.warning;
    return COLORS.error;
  };

  const getScoreEmoji = (score) => {
    if (score >= 80) return 'emoticon-happy';
    if (score >= 60) return 'emoticon-neutral';
    return 'emoticon-sad';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Avatar.Icon
          size={60}
          icon="leaf"
          style={styles.headerIcon}
          color={COLORS.surface}
        />
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Soil Health Monitor
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          मिट्टी स्वास्थ्य जांच • Check your soil parameters
        </Text>
      </View>

      <Card style={styles.inputCard}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="test-tube" size={22} color={COLORS.soilGreen} />
            <Text variant="titleLarge" style={styles.sectionTitle}>
              Enter Soil Parameters
            </Text>
          </View>

          <TextInput
            label="pH Level (0-14)"
            value={soilData.ph}
            onChangeText={(value) => updateSoilData('ph', value)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="test-tube" />}
          />

          <TextInput
            label="Nitrogen (N) - mg/kg"
            value={soilData.nitrogen}
            onChangeText={(value) => updateSoilData('nitrogen', value)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="molecule" />}
          />

          <TextInput
            label="Phosphorus (P) - mg/kg"
            value={soilData.phosphorus}
            onChangeText={(value) => updateSoilData('phosphorus', value)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="atom" />}
          />

          <TextInput
            label="Potassium (K) - mg/kg"
            value={soilData.potassium}
            onChangeText={(value) => updateSoilData('potassium', value)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="chemical-weapon" />}
          />

          <TextInput
            label="Organic Matter (%)"
            value={soilData.organicMatter}
            onChangeText={(value) => updateSoilData('organicMatter', value)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="leaf" />}
          />

          <Button
            mode="contained"
            onPress={analyzeSoil}
            loading={isAnalyzing}
            style={styles.analyzeButton}
            icon="microscope"
            buttonColor={COLORS.soilGreen}
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Soil Health'}
          </Button>
        </Card.Content>
      </Card>

      {analysis && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <View style={styles.resultHeader}>
              <MaterialCommunityIcons name="chart-bar" size={22} color={COLORS.soilGreen} />
              <Text variant="titleLarge" style={styles.sectionTitle}>
                Analysis Results
              </Text>
            </View>

            <View style={styles.healthScore}>
              <MaterialCommunityIcons
                name={getScoreEmoji(analysis.overallScore)}
                size={48}
                color={getScoreColor(analysis.overallScore)}
              />
              <Text variant="headlineSmall" style={[styles.scoreText, { color: getScoreColor(analysis.overallScore) }]}>
                {analysis.overallScore}/100
              </Text>
              <Text variant="bodyMedium" style={styles.scoreLabel}>
                {getScoreLabel(analysis.overallScore)}
              </Text>
              <ProgressBar
                progress={analysis.overallScore / 100}
                style={styles.progressBar}
                color={getScoreColor(analysis.overallScore)}
              />
            </View>

            <View style={styles.parametersGrid}>
              <View style={styles.paramItem}>
                <Text variant="bodySmall" style={styles.paramLabel}>pH Level</Text>
                <Text variant="bodyMedium" style={styles.paramValue}>{analysis.ph}</Text>
              </View>
              <View style={styles.paramItem}>
                <Text variant="bodySmall" style={styles.paramLabel}>Nitrogen</Text>
                <Text variant="bodyMedium" style={styles.paramValue}>{analysis.nitrogen} mg/kg</Text>
              </View>
              <View style={styles.paramItem}>
                <Text variant="bodySmall" style={styles.paramLabel}>Phosphorus</Text>
                <Text variant="bodyMedium" style={styles.paramValue}>{analysis.phosphorus} mg/kg</Text>
              </View>
              <View style={styles.paramItem}>
                <Text variant="bodySmall" style={styles.paramLabel}>Potassium</Text>
                <Text variant="bodyMedium" style={styles.paramValue}>{analysis.potassium} mg/kg</Text>
              </View>
            </View>

            <View style={styles.recommendationsSection}>
              <View style={styles.recHeader}>
                <MaterialCommunityIcons name="lightbulb-outline" size={20} color={COLORS.warning} />
                <Text variant="titleMedium" style={styles.recTitle}>
                  Recommendations
                </Text>
              </View>
              {analysis.recommendations.map((rec, index) => (
                <View key={index} style={styles.recommendationItem}>
                  <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.soilGreen} />
                  <Text variant="bodyMedium" style={styles.recommendationText}>
                    {rec}
                  </Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
};

const performSoilAnalysis = (data) => {
  const ph = parseFloat(data.ph) || 7;
  const nitrogen = parseFloat(data.nitrogen) || 0;
  const phosphorus = parseFloat(data.phosphorus) || 15;
  const potassium = parseFloat(data.potassium) || 100;
  const organicMatter = parseFloat(data.organicMatter) || 1;

  let score = 0;
  const recommendations = [];

  if (ph >= 6.5 && ph <= 7.5) {
    score += 30;
  } else {
    score += 15;
    if (ph < 6.5) {
      recommendations.push('Soil is acidic. Add lime to raise pH.');
    } else {
      recommendations.push('Soil is alkaline. Add sulfur or organic matter to lower pH.');
    }
  }

  if (nitrogen >= 40) {
    score += 25;
  } else if (nitrogen >= 20) {
    score += 15;
    recommendations.push('Apply nitrogen-rich fertilizers like Urea.');
  } else {
    score += 5;
    recommendations.push('Nitrogen is very low. Use organic compost and nitrogen fertilizers.');
  }

  if (phosphorus >= 20) {
    score += 20;
  } else {
    score += 10;
    recommendations.push('Phosphorus levels are low. Apply DAP or superphosphate.');
  }

  if (potassium >= 150) {
    score += 15;
  } else {
    score += 8;
    recommendations.push('Potassium is low. Apply potash fertilizers.');
  }

  if (organicMatter >= 2) {
    score += 10;
  } else {
    score += 5;
    recommendations.push('Organic matter is low. Add compost or green manure.');
  }

  if (recommendations.length === 0) {
    recommendations.push('Excellent soil health! Continue current practices.');
  }

  return {
    ph,
    nitrogen,
    phosphorus,
    potassium,
    organicMatter,
    overallScore: score,
    recommendations,
  };
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.soilGreen,
  },
  headerIcon: {
    backgroundColor: COLORS.soilGreen,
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
  inputCard: {
    margin: 16,
    elevation: 4,
    borderRadius: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  input: {
    marginBottom: 12,
  },
  analyzeButton: {
    marginTop: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  resultCard: {
    margin: 16,
    marginTop: 0,
    elevation: 4,
    borderRadius: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  healthScore: {
    alignItems: 'center',
    marginBottom: 24,
  },
  scoreText: {
    fontWeight: 'bold',
    marginTop: 8,
  },
  scoreLabel: {
    color: COLORS.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  progressBar: {
    height: 12,
    borderRadius: 6,
    width: '100%',
    marginTop: 12,
  },
  parametersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  paramItem: {
    flexDirection: 'column',
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 10,
    flex: 1,
    minWidth: '45%',
  },
  paramLabel: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  paramValue: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  recommendationsSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  recHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  recommendationText: {
    marginLeft: 10,
    flex: 1,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});

export default SoilHealthScreen;
