import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl
} from 'react-native';
import {
  Text,
  Card,
  Avatar,
  Chip,
  ActivityIndicator
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import MockDataService from '../services/MockDataService';

const WeatherScreen = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadWeather();
  }, []);

  const loadWeather = async () => {
    try {
      const data = await MockDataService.getWeatherData('Ludhiana');
      setWeather(data[0]);
    } catch (error) {
      console.error('Failed to load weather:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadWeather();
    setRefreshing(false);
  };

  const getWeatherIcon = (condition) => {
    const c = condition?.toLowerCase() || '';
    if (c.includes('cloud')) return 'weather-cloudy';
    if (c.includes('rain')) return 'weather-rainy';
    if (c.includes('sun') || c.includes('clear')) return 'weather-sunny';
    if (c.includes('storm')) return 'weather-lightning';
    if (c.includes('fog') || c.includes('mist')) return 'weather-fog';
    return 'weather-partly-cloudy';
  };

  const getWeatherColor = (condition) => {
    const c = condition?.toLowerCase() || '';
    if (c.includes('rain') || c.includes('storm')) return COLORS.info;
    if (c.includes('cloud')) return COLORS.textSecondary;
    if (c.includes('sun') || c.includes('clear')) return COLORS.warning;
    return COLORS.primary;
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.header}>
        <Avatar.Icon
          size={60}
          icon="weather-cloudy"
          style={styles.headerIcon}
          color={COLORS.surface}
        />
        <Text variant="headlineMedium" style={styles.headerTitle}>
          Weather Forecast
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          मौसम की जानकारी • Current weather for your farm
        </Text>
      </View>

      {weather && (
        <>
          <Card style={styles.currentCard}>
            <Card.Content style={styles.currentContent}>
              <View style={styles.currentTop}>
                <MaterialCommunityIcons
                  name={getWeatherIcon(weather.weather_condition)}
                  size={72}
                  color={getWeatherColor(weather.weather_condition)}
                />
                <View style={styles.currentInfo}>
                  <Text variant="headlineLarge" style={styles.currentTemp}>
                    {weather.temperature_max}°C
                  </Text>
                  <Text variant="bodyLarge" style={styles.currentCondition}>
                    {weather.weather_condition}
                  </Text>
                  <View style={styles.locationRow}>
                    <MaterialCommunityIcons name="map-marker" size={16} color={COLORS.textSecondary} />
                    <Text variant="bodySmall" style={styles.locationText}>
                      Ludhiana, Punjab
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.currentDetails}>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="thermometer" size={20} color={COLORS.warning} />
                  <Text variant="bodySmall" style={styles.detailLabel}>Min / Max</Text>
                  <Text variant="bodyMedium" style={styles.detailValue}>
                    {weather.temperature_min}° / {weather.temperature_max}°C
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="water-percent" size={20} color={COLORS.info} />
                  <Text variant="bodySmall" style={styles.detailLabel}>Humidity</Text>
                  <Text variant="bodyMedium" style={styles.detailValue}>
                    {weather.humidity}%
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="weather-windy" size={20} color={COLORS.textSecondary} />
                  <Text variant="bodySmall" style={styles.detailLabel}>Wind</Text>
                  <Text variant="bodyMedium" style={styles.detailValue}>
                    {weather.wind_speed} km/h
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="water" size={20} color={COLORS.info} />
                  <Text variant="bodySmall" style={styles.detailLabel}>Rainfall</Text>
                  <Text variant="bodyMedium" style={styles.detailValue}>
                    {weather.rainfall} mm
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.alertCard}>
            <Card.Content style={styles.alertContent}>
              <MaterialCommunityIcons
                name={weather.alert === 'No weather alerts' ? 'shield-check' : 'alert-circle'}
                size={24}
                color={weather.alert === 'No weather alerts' ? COLORS.success : COLORS.warning}
              />
              <View style={styles.alertText}>
                <Text variant="titleSmall" style={styles.alertTitle}>
                  Weather Alert
                </Text>
                <Text variant="bodySmall" style={styles.alertMessage}>
                  {weather.alert || 'No weather alerts in your region'}
                </Text>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.adviceCard}>
            <Card.Content>
              <View style={styles.adviceHeader}>
                <MaterialCommunityIcons name="lightbulb-outline" size={20} color={COLORS.warning} />
                <Text variant="titleMedium" style={styles.adviceTitle}>
                  Farming Advice
                </Text>
              </View>
              <Text variant="bodyMedium" style={styles.adviceText}>
                {weather.rainfall > 0
                  ? 'Rainfall expected. Delay irrigation and consider covering sensitive crops.'
                  : weather.temperature_max > 35
                    ? 'High temperatures expected. Ensure adequate irrigation and provide shade for young plants.'
                    : 'Favorable weather for most farming activities. Consider planting or applying fertilizers.'}
              </Text>
            </Card.Content>
          </Card>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.info,
  },
  headerIcon: {
    backgroundColor: COLORS.info,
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
  currentCard: {
    margin: 16,
    marginBottom: 8,
    elevation: 4,
    borderRadius: 16,
  },
  currentContent: {
    padding: 20,
  },
  currentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  currentInfo: {
    marginLeft: 20,
    flex: 1,
  },
  currentTemp: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  currentCondition: {
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  currentDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  detailItem: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    padding: 12,
    backgroundColor: COLORS.background,
    borderRadius: 12,
  },
  detailLabel: {
    color: COLORS.textSecondary,
    marginTop: 4,
    fontSize: 11,
  },
  detailValue: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginTop: 2,
    fontSize: 13,
  },
  alertCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 16,
    elevation: 2,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  alertText: {
    marginLeft: 12,
    flex: 1,
  },
  alertTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  alertMessage: {
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  adviceCard: {
    margin: 16,
    marginTop: 0,
    borderRadius: 16,
    elevation: 2,
  },
  adviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  adviceTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  adviceText: {
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
});

export default WeatherScreen;
