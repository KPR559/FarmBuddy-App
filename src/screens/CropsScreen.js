import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Text, Card, Avatar, Chip, ProgressBar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../constants/colors';

const CropsScreen = () => {
  const { t } = useTranslation();

  const crops = [
    { name: 'Wheat', stage: 'Growing', health: 'Good', daysToHarvest: 45, healthScore: 78, icon: 'barley', color: '#FFC107' },
    { name: 'Rice', stage: 'Seedling', health: 'Excellent', daysToHarvest: 90, healthScore: 92, icon: 'rice', color: '#4CAF50' },
    { name: 'Corn', stage: 'Mature', health: 'Fair', daysToHarvest: 15, healthScore: 62, icon: 'corn', color: '#FF9800' },
  ];

  const getHealthColor = (score) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.error;
  };

  const getHealthIcon = (score) => {
    if (score >= 80) return 'emoticon-happy';
    if (score >= 60) return 'emoticon-neutral';
    return 'emoticon-sad';
  };

  const getStageIcon = (stage) => {
    switch (stage?.toLowerCase()) {
      case 'seedling': return 'sprout';
      case 'growing': return 'leaf';
      case 'mature': return 'tree';
      default: return 'sprout';
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Avatar.Icon
          size={60}
          icon="sprout"
          style={styles.headerIcon}
          color={COLORS.surface}
        />
        <Text variant="headlineMedium" style={styles.headerText}>
          {t('crops')}
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          फसलें • Monitor your crop health
        </Text>
      </View>

      {crops.map((crop, index) => (
        <Card key={index} style={styles.cropCard}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.cropHeader}>
              <View style={styles.cropInfo}>
                <Avatar.Text
                  size={50}
                  label={crop.name[0]}
                  style={[styles.cropAvatar, { backgroundColor: crop.color + '20' }]}
                  labelStyle={{ color: crop.color, fontWeight: 'bold', fontSize: 20 }}
                />
                <View style={styles.cropText}>
                  <Text variant="titleLarge" style={styles.cropName}>
                    {crop.name}
                  </Text>
                  <View style={styles.stageRow}>
                    <MaterialCommunityIcons
                      name={getStageIcon(crop.stage)}
                      size={16}
                      color={COLORS.primary}
                    />
                    <Text variant="bodySmall" style={styles.stageText}>
                      {crop.stage}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.healthBadge}>
                <MaterialCommunityIcons
                  name={getHealthIcon(crop.healthScore)}
                  size={20}
                  color={getHealthColor(crop.healthScore)}
                />
                <Text
                  variant="bodySmall"
                  style={[styles.healthText, { color: getHealthColor(crop.healthScore) }]}
                >
                  {crop.health}
                </Text>
              </View>
            </View>

            <View style={styles.healthSection}>
              <View style={styles.healthRow}>
                <Text variant="bodySmall" style={styles.healthLabel}>Health Score</Text>
                <Text variant="bodySmall" style={[styles.healthValue, { color: getHealthColor(crop.healthScore) }]}>
                  {crop.healthScore}%
                </Text>
              </View>
              <ProgressBar
                progress={crop.healthScore / 100}
                style={styles.healthBar}
                color={getHealthColor(crop.healthScore)}
              />
            </View>

            <View style={styles.detailsRow}>
              <View style={styles.detail}>
                <MaterialCommunityIcons name="calendar-clock" size={16} color={COLORS.textSecondary} />
                <Text variant="bodySmall" style={styles.detailText}>
                  Harvest in {crop.daysToHarvest} days
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      ))}

      <Card style={styles.addCard}>
        <Card.Content style={styles.addContent}>
          <MaterialCommunityIcons name="plus-circle-outline" size={32} color={COLORS.primary} />
          <Text variant="bodyMedium" style={styles.addText}>
            Add New Crop
          </Text>
        </Card.Content>
      </Card>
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
    backgroundColor: COLORS.primary,
  },
  headerIcon: {
    backgroundColor: COLORS.primary,
    marginBottom: 10,
  },
  headerText: {
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: COLORS.surface,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: 5,
  },
  cropCard: {
    margin: 8,
    marginHorizontal: 16,
    borderRadius: 16,
    elevation: 3,
  },
  cardContent: {
    padding: 16,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cropAvatar: {
    marginRight: 12,
  },
  cropText: {
    flex: 1,
  },
  cropName: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  stageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  stageText: {
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  healthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  healthText: {
    marginLeft: 4,
    fontWeight: 'bold',
    fontSize: 11,
  },
  healthSection: {
    marginBottom: 12,
  },
  healthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  healthLabel: {
    color: COLORS.textSecondary,
  },
  healthValue: {
    fontWeight: 'bold',
  },
  healthBar: {
    height: 8,
    borderRadius: 4,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  addCard: {
    margin: 16,
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: COLORS.primary + '40',
    backgroundColor: COLORS.primary + '08',
    elevation: 0,
  },
  addContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  addText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default CropsScreen;
