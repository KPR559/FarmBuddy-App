import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import {
  Text,
  Card,
  Avatar,
  Divider
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const ProfileScreen = () => {
  const menuItems = [
    { icon: 'bell-outline', label: 'Notifications', color: COLORS.info },
    { icon: 'translate', label: 'Language', color: COLORS.primary },
    { icon: 'theme-light-dark', label: 'Theme', color: COLORS.warning },
    { icon: 'information-outline', label: 'About', color: COLORS.govPurple },
    { icon: 'help-circle-outline', label: 'Help & Support', color: COLORS.secondary },
    { icon: 'shield-check-outline', label: 'Privacy Policy', color: COLORS.textSecondary },
  ];

  const stats = [
    { icon: 'sprout', label: 'Crops Tracked', value: '3' },
    { icon: 'chart-line', label: 'Price Alerts', value: '2' },
    { icon: 'message-text', label: 'Community Posts', value: '5' },
    { icon: 'leaf', label: 'Soil Tests', value: '1' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Avatar.Icon
            size={80}
            icon="account-circle"
            style={styles.avatar}
            color={COLORS.surface}
          />
          <View style={styles.onlineDot} />
        </View>
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Farmer
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Ludhiana, Punjab
        </Text>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="check-circle" size={14} color={COLORS.primary} />
            <Text variant="bodySmall" style={styles.badgeText}>Verified Farmer</Text>
          </View>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="star" size={14} color={COLORS.warning} />
            <Text variant="bodySmall" style={styles.badgeText}>Premium</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <MaterialCommunityIcons name={stat.icon} size={24} color={COLORS.primary} />
            <Text variant="headlineSmall" style={styles.statValue}>
              {stat.value}
            </Text>
            <Text variant="bodySmall" style={styles.statLabel}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      <Card style={styles.menuCard}>
        <Card.Content style={styles.menuContent}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index}>
              <View style={styles.menuRow}>
                <View style={[styles.menuIconContainer, { backgroundColor: item.color + '15' }]}>
                  <MaterialCommunityIcons name={item.icon} size={22} color={item.color} />
                </View>
                <Text variant="bodyLarge" style={styles.menuLabel}>
                  {item.label}
                </Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.textSecondary} />
              </View>
              {index < menuItems.length - 1 && <Divider style={styles.menuDivider} />}
            </TouchableOpacity>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.farmCard}>
        <Card.Content>
          <View style={styles.farmHeader}>
            <MaterialCommunityIcons name="farm" size={24} color={COLORS.primary} />
            <Text variant="titleMedium" style={styles.farmTitle}>My Farm</Text>
          </View>
          <View style={styles.farmDetail}>
            <Text variant="bodySmall" style={styles.farmLabel}>Total Area</Text>
            <Text variant="bodyMedium" style={styles.farmValue}>5.2 acres</Text>
          </View>
          <View style={styles.farmDetail}>
            <Text variant="bodySmall" style={styles.farmLabel}>Primary Crop</Text>
            <Text variant="bodyMedium" style={styles.farmValue}>Wheat</Text>
          </View>
          <View style={styles.farmDetail}>
            <Text variant="bodySmall" style={styles.farmLabel}>Soil Type</Text>
            <Text variant="bodyMedium" style={styles.farmValue}>Loamy</Text>
          </View>
        </Card.Content>
      </Card>

      <View style={styles.footer}>
        <Text variant="bodySmall" style={styles.footerText}>
          FarmBuddy v1.0.0
        </Text>
      </View>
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
    padding: 24,
    paddingTop: 36,
    backgroundColor: COLORS.dark,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    backgroundColor: COLORS.primary,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.success,
    borderWidth: 2,
    borderColor: COLORS.dark,
  },
  headerTitle: {
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: COLORS.surface,
    opacity: 0.8,
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: COLORS.surface,
    marginLeft: 4,
    fontSize: 11,
  },
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 12,
    elevation: 2,
  },
  statValue: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginTop: 4,
  },
  statLabel: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontSize: 11,
    marginTop: 2,
  },
  menuCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    elevation: 2,
  },
  menuContent: {
    padding: 4,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    color: COLORS.text,
    flex: 1,
    marginLeft: 12,
  },
  menuDivider: {
    marginLeft: 60,
  },
  farmCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    elevation: 2,
  },
  farmHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  farmTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  farmDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  farmLabel: {
    color: COLORS.textSecondary,
  },
  farmValue: {
    color: COLORS.text,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    padding: 20,
  },
  footerText: {
    color: COLORS.textSecondary,
  },
});

export default ProfileScreen;
