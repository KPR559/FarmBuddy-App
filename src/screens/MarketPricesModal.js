import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  Modal, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  RefreshControl
} from 'react-native';
import { 
  Text, 
  Card, 
  Button, 
  IconButton,
  Searchbar,
  Chip,
  Avatar
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../constants/colors';

const MarketPricesModal = ({ visible, onClose }) => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const marketData = [
    {
      id: 'wheat',
      crop: 'Wheat',
      location: 'Ludhiana',
      price: '₹2,150',
      unit: 'per quintal',
      change: '+₹50 (2.4%)',
      trend: 'up',
      avatar: 'W',
      color: '#4CAF50'
    },
    {
      id: 'rice',
      crop: 'Rice',
      location: 'Amritsar',
      price: '₹3,200',
      unit: 'per quintal',
      change: '-₹80 (2.4%)',
      trend: 'down',
      avatar: 'R',
      color: '#FF9800'
    },
    {
      id: 'maize',
      crop: 'Maize',
      location: 'Jalandhar',
      price: '₹1,850',
      unit: 'per quintal',
      change: '+₹25 (1.4%)',
      trend: 'up',
      avatar: 'M',
      color: '#FFC107'
    },
    {
      id: 'cotton',
      crop: 'Cotton',
      location: 'Bathinda',
      price: '₹5,800',
      unit: 'per quintal',
      change: '+₹120 (2.1%)',
      trend: 'up',
      avatar: 'C',
      color: '#E0E0E0'
    },
    {
      id: 'sugarcane',
      crop: 'Sugarcane',
      location: 'Patiala',
      price: '₹350',
      unit: 'per quintal',
      change: '₹0 (0%)',
      trend: 'stable',
      avatar: 'S',
      color: '#8BC34A'
    },
    {
      id: 'potato',
      crop: 'Potato',
      location: 'Hoshiarpur',
      price: '₹1,200',
      unit: 'per quintal',
      change: '-₹30 (2.4%)',
      trend: 'down',
      avatar: 'P',
      color: '#795548'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Crops' },
    { id: 'grains', label: 'Grains' },
    { id: 'cash_crops', label: 'Cash Crops' },
    { id: 'vegetables', label: 'Vegetables' }
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert('Updated!', 'Market prices have been refreshed.');
    }, 2000);
  };

  const handleViewTrend = (crop) => {
    Alert.alert(
      `${crop.crop} Price Trend`,
      `Location: ${crop.location}\nCurrent Price: ${crop.price}\nWeek Change: ${crop.change}\n\nView detailed charts and historical data.`,
      [
        { text: 'Cancel' },
        { text: 'View Chart', onPress: () => console.log('View trend chart') }
      ]
    );
  };

  const handleSetAlert = (crop) => {
    Alert.alert(
      `Price Alert for ${crop.crop}`,
      'Set price alerts to get notified when prices change.',
      [
        { text: 'Cancel' },
        { text: 'Set Alert', onPress: () => Alert.alert('Alert Set!', `You'll be notified of ${crop.crop} price changes.`) }
      ]
    );
  };

  const filteredData = marketData.filter(item =>
    item.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPriceCard = (item) => (
    <Card key={item.id} style={styles.priceCard} elevation={2}>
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

        <View style={styles.trendSection}>
          <View style={styles.changeInfo}>
            <MaterialCommunityIcons 
              name={item.trend === 'up' ? 'trending-up' : item.trend === 'down' ? 'trending-down' : 'trending-neutral'} 
              size={16} 
              color={item.trend === 'up' ? COLORS.success : item.trend === 'down' ? COLORS.error : COLORS.textSecondary} 
            />
            <Text 
              variant="bodySmall" 
              style={[
                styles.changeText,
                { color: item.trend === 'up' ? COLORS.success : item.trend === 'down' ? COLORS.error : COLORS.textSecondary }
              ]}
            >
              {item.change}
            </Text>
            <Text variant="bodySmall" style={styles.vsLastWeek}>
              vs last week
            </Text>
          </View>

          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              onPress={() => handleViewTrend(item)}
              style={styles.trendButton}
              labelStyle={styles.trendButtonText}
            >
              View Trend
            </Button>
            <IconButton
              icon="bell-outline"
              size={20}
              onPress={() => handleSetAlert(item)}
              style={styles.alertButton}
            />
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons 
              name="chart-line" 
              size={28} 
              color={COLORS.marketBlue} 
            />
            <View style={styles.titleText}>
              <Text variant="headlineSmall" style={styles.pageTitle}>
                Current Market Prices
              </Text>
              <View style={styles.subtitleRow}>
                <MaterialCommunityIcons name="clock-outline" size={16} color={COLORS.textSecondary} />
                <Text variant="bodyMedium" style={styles.pageSubtitle}>
                  Last updated: 2 hours ago
                </Text>
              </View>
            </View>
            <IconButton
              icon="close"
              size={24}
              onPress={onClose}
              style={styles.closeButton}
            />
          </View>
        </View>

        {/* Search and Refresh */}
        <View style={styles.searchSection}>
          <View style={styles.searchRow}>
            <Searchbar
              placeholder="Search crops or locations..."
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchBar}
              iconColor={COLORS.primary}
            />
            <IconButton
              icon="refresh"
              size={24}
              onPress={handleRefresh}
              style={styles.refreshButton}
            />
          </View>
        </View>

        {/* Filters */}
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

        {/* Market Data */}
        <ScrollView 
          style={styles.content} 
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={styles.pricesContainer}>
            {filteredData.map(renderPriceCard)}
          </View>

          {/* Additional Info */}
          <Card style={styles.infoCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.infoTitle}>
                Market Information
              </Text>
              <Text variant="bodyMedium" style={styles.infoText}>
                • Prices are updated every 2 hours from major mandis
              </Text>
              <Text variant="bodyMedium" style={styles.infoText}>
                • Set price alerts to track your favorite crops
              </Text>
              <Text variant="bodyMedium" style={styles.infoText}>
                • Historical data available for trend analysis
              </Text>
            </Card.Content>
          </Card>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="bodySmall" style={styles.footerText}>
            Data sourced from APMC markets across Punjab
          </Text>
        </View>
      </View>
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
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  pageSubtitle: {
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  closeButton: {
    margin: 0,
  },
  searchSection: {
    padding: 16,
    backgroundColor: COLORS.surface,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBar: {
    backgroundColor: COLORS.background,
    elevation: 0,
    flex: 1,
    marginRight: 8,
  },
  refreshButton: {
    margin: 0,
    backgroundColor: COLORS.primary + '10',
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
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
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
    marginBottom: 16,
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
  trendSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  changeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  changeText: {
    marginLeft: 4,
    fontWeight: 'bold',
    fontSize: 14,
  },
  vsLastWeek: {
    color: COLORS.textSecondary,
    marginLeft: 8,
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendButton: {
    borderColor: COLORS.primary,
    borderRadius: 8,
    marginRight: 8,
  },
  trendButtonText: {
    color: COLORS.primary,
    fontSize: 12,
  },
  alertButton: {
    margin: 0,
    backgroundColor: COLORS.background,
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

export default MarketPricesModal;