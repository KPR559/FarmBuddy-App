import React, { useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Alert
} from 'react-native';
import {
  Text,
  Card,
  Avatar,
  Searchbar,
  IconButton,
  Chip
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../constants/colors';

const MarketScreen = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const marketData = [
    { id: 'wheat', crop: 'Wheat', location: 'Ludhiana', price: '₹2,150', unit: 'per quintal', change: '+₹50 (2.4%)', trend: 'up', avatar: 'W', color: '#4CAF50' },
    { id: 'rice', crop: 'Rice', location: 'Amritsar', price: '₹3,200', unit: 'per quintal', change: '-₹80 (2.4%)', trend: 'down', avatar: 'R', color: '#FF9800' },
    { id: 'maize', crop: 'Maize', location: 'Jalandhar', price: '₹1,850', unit: 'per quintal', change: '+₹25 (1.4%)', trend: 'up', avatar: 'M', color: '#FFC107' },
    { id: 'cotton', crop: 'Cotton', location: 'Bathinda', price: '₹5,800', unit: 'per quintal', change: '+₹120 (2.1%)', trend: 'up', avatar: 'C', color: '#E0E0E0' },
    { id: 'sugarcane', crop: 'Sugarcane', location: 'Patiala', price: '₹350', unit: 'per quintal', change: '₹0 (0%)', trend: 'stable', avatar: 'S', color: '#8BC34A' },
    { id: 'potato', crop: 'Potato', location: 'Hoshiarpur', price: '₹1,200', unit: 'per quintal', change: '-₹30 (2.4%)', trend: 'down', avatar: 'P', color: '#795548' },
  ];

  const filters = [
    { id: 'all', label: 'All Crops' },
    { id: 'grains', label: 'Grains' },
    { id: 'cash_crops', label: 'Cash Crops' },
    { id: 'vegetables', label: 'Vegetables' },
  ];

  const filteredData = marketData.filter(item =>
    item.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const handleViewDetails = (item) => {
    Alert.alert(
      `${item.crop} - ${item.location}`,
      `Current Price: ${item.price}\nChange: ${item.change}\n\nTrend: ${item.trend === 'up' ? 'Upward ↑' : item.trend === 'down' ? 'Downward ↓' : 'Stable →'}\nMarket: ${item.location} Mandi`,
      [
        { text: 'Close' },
        { text: 'Set Price Alert', onPress: () => Alert.alert('Alert Set', `You'll be notified of ${item.crop} price changes.`) },
      ]
    );
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return { name: 'trending-up', color: COLORS.success };
      case 'down': return { name: 'trending-down', color: COLORS.error };
      default: return { name: 'trending-neutral', color: COLORS.textSecondary };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Avatar.Icon
          size={60}
          icon="chart-line"
          style={styles.headerIcon}
          color={COLORS.surface}
        />
        <Text variant="headlineMedium" style={styles.headerTitle}>
          {t('market_prices')}
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          मंडी भाव • Current crop prices in major mandis
        </Text>
      </View>

      <View style={styles.searchSection}>
        <Searchbar
          placeholder="Search crops or locations..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={COLORS.primary}
        />
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterChip,
                selectedFilter === filter.id && styles.activeFilterChip
              ]}
              onPress={() => setSelectedFilter(filter.id)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter.id && styles.activeFilterText
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <View style={styles.pricesContainer}>
          {filteredData.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Card.Content style={styles.emptyContent}>
                <MaterialCommunityIcons name="search-off" size={48} color={COLORS.textSecondary} />
                <Text variant="bodyMedium" style={styles.emptyText}>
                  No crops found matching "{searchQuery}"
                </Text>
              </Card.Content>
            </Card>
          ) : (
            filteredData.map((item) => {
              const trend = getTrendIcon(item.trend);
              return (
                <TouchableOpacity key={item.id} onPress={() => handleViewDetails(item)}>
                  <Card style={styles.priceCard} elevation={2}>
                    <Card.Content style={styles.cardContent}>
                      <View style={styles.priceHeader}>
                        <View style={styles.cropInfo}>
                          <Avatar.Text
                            size={48}
                            label={item.avatar}
                            style={[styles.avatar, { backgroundColor: item.color + '20' }]}
                            labelStyle={[styles.avatarText, { color: item.color }]}
                          />
                          <View style={styles.cropDetails}>
                            <Text variant="titleMedium" style={styles.cropName}>
                              {item.crop}
                            </Text>
                            <View style={styles.locationRow}>
                              <MaterialCommunityIcons name="map-marker" size={14} color={COLORS.textSecondary} />
                              <Text variant="bodySmall" style={styles.location}>
                                {item.location}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View style={styles.priceInfo}>
                          <Text variant="headlineSmall" style={styles.price}>
                            {item.price}
                          </Text>
                          <Text variant="bodySmall" style={styles.unit}>
                            {item.unit}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.trendRow}>
                        <MaterialCommunityIcons
                          name={trend.name}
                          size={20}
                          color={trend.color}
                        />
                        <Text style={[styles.changeText, { color: trend.color }]}>
                          {item.change}
                        </Text>
                        <Text variant="bodySmall" style={styles.vsLabel}>
                          vs last week
                        </Text>
                      </View>
                    </Card.Content>
                  </Card>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.infoTitle}>
              Market Information
            </Text>
            <Text variant="bodySmall" style={styles.infoText}>
              • Prices updated every 2 hours from APMC mandis
            </Text>
            <Text variant="bodySmall" style={styles.infoText}>
              • Tap on any crop to see price trends and set alerts
            </Text>
            <Text variant="bodySmall" style={styles.infoText}>
              • Data sourced from major mandis across Punjab
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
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
    backgroundColor: COLORS.marketBlue,
  },
  headerIcon: {
    backgroundColor: COLORS.marketBlue,
    marginBottom: 10,
  },
  headerTitle: {
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: COLORS.surface,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: 5,
  },
  searchSection: {
    padding: 16,
    paddingBottom: 8,
    backgroundColor: COLORS.surface,
  },
  searchBar: {
    backgroundColor: COLORS.background,
    elevation: 0,
  },
  filtersContainer: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeFilterChip: {
    backgroundColor: COLORS.marketBlue,
    borderColor: COLORS.marketBlue,
  },
  filterText: {
    color: COLORS.textSecondary,
    fontWeight: '500',
    fontSize: 12,
  },
  activeFilterText: {
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  pricesContainer: {
    marginBottom: 16,
  },
  priceCard: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    marginBottom: 12,
  },
  cardContent: {
    padding: 16,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    marginRight: 12,
  },
  avatarText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  cropDetails: {
    flex: 1,
  },
  cropName: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  price: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  unit: {
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    marginLeft: 4,
    fontWeight: 'bold',
    fontSize: 14,
  },
  vsLabel: {
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  emptyCard: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },
  emptyContent: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: COLORS.textSecondary,
    marginTop: 12,
    textAlign: 'center',
  },
  infoCard: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    marginBottom: 16,
  },
  infoTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoText: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
});

export default MarketScreen;
