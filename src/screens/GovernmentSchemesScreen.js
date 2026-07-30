import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  Modal, 
  ScrollView, 
  TouchableOpacity,
  Alert 
} from 'react-native';
import { 
  Text, 
  Card, 
  Button, 
  IconButton,
  Searchbar,
  Chip
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const GovernmentSchemesModal = ({ visible, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('available');

  const schemes = [
    {
      id: 'pm-kisan',
      name: 'PM-KISAN',
      description: 'Direct income support to farmers',
      status: 'Active',
      eligibility: 'All landholding farmers',
      benefit: '₹6,000 per year',
      deadline: '31st March 2025',
      enrolled: false,
    },
    {
      id: 'crop-insurance',
      name: 'Crop Insurance',
      description: 'Protection against crop losses',
      status: 'Enrolled',
      eligibility: 'All farmers with Aadhaar',
      benefit: 'Up to 100% coverage',
      deadline: 'Before sowing',
      enrolled: true,
    },
    {
      id: 'kcc',
      name: 'Kisan Credit Card',
      description: 'Credit facility for farmers',
      status: 'Available',
      eligibility: 'All farmers',
      benefit: 'Up to ₹3 lakh credit',
      deadline: 'No deadline',
      enrolled: false,
    },
    {
      id: 'soil-health',
      name: 'Soil Health Card',
      description: 'Free soil testing and recommendations',
      status: 'Available',
      eligibility: 'All farmers',
      benefit: 'Free soil analysis',
      deadline: 'Ongoing',
      enrolled: false,
    }
  ];

  const tabs = [
    { id: 'available', label: 'Available Schemes' },
    { id: 'eligibility', label: 'Eligibility Check' },
    { id: 'status', label: 'Application Status' },
    { id: 'documents', label: 'Required Documents' }
  ];

  const handleApplyNow = (scheme) => {
    Alert.alert(
      `Apply for ${scheme.name}`,
      `You are about to apply for ${scheme.description}.\n\nBenefit: ${scheme.benefit}\nDeadline: ${scheme.deadline}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Apply Now', 
          onPress: () => {
            Alert.alert('Application Started', 'Redirecting to government portal...');
          }
        }
      ]
    );
  };

  const handleLearnMore = (scheme) => {
    Alert.alert(
      scheme.name,
      `${scheme.description}\n\nEligibility: ${scheme.eligibility}\nBenefit: ${scheme.benefit}\nDeadline: ${scheme.deadline}\n\nFor more details, visit the official government website.`,
      [{ text: 'OK' }]
    );
  };

  const filteredSchemes = schemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderSchemeCard = (scheme) => (
    <Card key={scheme.id} style={styles.schemeCard} elevation={2}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.schemeHeader}>
          <View style={styles.schemeTitle}>
            <Text variant="titleLarge" style={styles.schemeName}>
              {scheme.name}
            </Text>
            <Chip 
              style={[
                styles.statusChip,
                { backgroundColor: scheme.enrolled ? COLORS.success + '20' : COLORS.primary + '20' }
              ]}
              textStyle={[
                styles.statusText,
                { color: scheme.enrolled ? COLORS.success : COLORS.primary }
              ]}
            >
              {scheme.status}
            </Chip>
          </View>
          
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              style={[styles.applyButton, { backgroundColor: COLORS.dark }]}
              labelStyle={styles.applyButtonText}
              onPress={() => handleApplyNow(scheme)}
              icon="open-in-new"
            >
              Apply Now
            </Button>
            <Button
              mode="text"
              onPress={() => handleLearnMore(scheme)}
              labelStyle={styles.learnMoreText}
            >
              Learn More
            </Button>
          </View>
        </View>

        <Text variant="bodyMedium" style={styles.schemeDescription}>
          {scheme.description}
        </Text>

        <View style={styles.schemeDetails}>
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text variant="bodySmall" style={styles.detailLabel}>Eligibility</Text>
              <Text variant="bodyMedium" style={styles.detailValue}>
                {scheme.eligibility}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Text variant="bodySmall" style={styles.detailLabel}>Benefit</Text>
              <Text 
                variant="bodyMedium" 
                style={[styles.detailValue, { color: COLORS.success, fontWeight: 'bold' }]}
              >
                {scheme.benefit}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Text variant="bodySmall" style={styles.detailLabel}>Application Deadline</Text>
              <Text variant="bodyMedium" style={styles.detailValue}>
                {scheme.deadline}
              </Text>
            </View>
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
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons 
              name="file-certificate-outline" 
              size={28} 
              color={COLORS.govPurple} 
            />
            <View style={styles.titleText}>
              <Text variant="headlineSmall" style={styles.pageTitle}>
                Government Schemes
              </Text>
              <Text variant="bodyMedium" style={styles.pageSubtitle}>
                Agricultural schemes and subsidies for farmers
              </Text>
            </View>
            <IconButton
              icon="close"
              size={24}
              onPress={onClose}
              style={styles.closeButton}
            />
          </View>
        </View>

        <View style={styles.searchSection}>
          <Searchbar
            placeholder="Search schemes..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            iconColor={COLORS.primary}
          />
        </View>

        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.tab,
                  selectedTab === tab.id && styles.activeTab
                ]}
                onPress={() => setSelectedTab(tab.id)}
              >
                <Text
                  style={[
                    styles.tabText,
                    selectedTab === tab.id && styles.activeTabText
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {selectedTab === 'available' && (
            <View style={styles.schemesContainer}>
              {filteredSchemes.map(renderSchemeCard)}
            </View>
          )}

          {selectedTab === 'eligibility' && (
            <Card style={styles.infoCard}>
              <Card.Content>
                <Text variant="titleLarge" style={styles.infoTitle}>
                  Eligibility Checker
                </Text>
                <Text variant="bodyMedium" style={styles.infoText}>
                  Check your eligibility for various government schemes based on your profile.
                </Text>
                <Button mode="contained" style={styles.checkButton}>
                  Check Eligibility
                </Button>
              </Card.Content>
            </Card>
          )}

          {selectedTab === 'status' && (
            <Card style={styles.infoCard}>
              <Card.Content>
                <Text variant="titleLarge" style={styles.infoTitle}>
                  Application Status
                </Text>
                <Text variant="bodyMedium" style={styles.infoText}>
                  Track your application status for submitted schemes.
                </Text>
                <Button mode="contained" style={styles.checkButton}>
                  Check Status
                </Button>
              </Card.Content>
            </Card>
          )}

          {selectedTab === 'documents' && (
            <Card style={styles.infoCard}>
              <Card.Content>
                <Text variant="titleLarge" style={styles.infoTitle}>
                  Required Documents
                </Text>
                <Text variant="bodyMedium" style={styles.infoText}>
                  Common documents required for government scheme applications:
                </Text>
                <View style={styles.documentsList}>
                  <Text style={styles.documentItem}>• Aadhaar Card</Text>
                  <Text style={styles.documentItem}>• Bank Account Details</Text>
                  <Text style={styles.documentItem}>• Land Records</Text>
                  <Text style={styles.documentItem}>• Income Certificate</Text>
                  <Text style={styles.documentItem}>• Passport Size Photos</Text>
                </View>
              </Card.Content>
            </Card>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <Text variant="bodySmall" style={styles.footerText}>
            Made by MGX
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
  pageSubtitle: {
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  closeButton: {
    margin: 0,
  },
  searchSection: {
    padding: 16,
    backgroundColor: COLORS.surface,
  },
  searchBar: {
    backgroundColor: COLORS.background,
    elevation: 0,
  },
  tabsContainer: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: COLORS.background,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontWeight: '500',
    fontSize: 12,
  },
  activeTabText: {
    color: COLORS.surface,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  schemesContainer: {
    gap: 16,
  },
  schemeCard: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    marginBottom: 16,
  },
  cardContent: {
    padding: 20,
  },
  schemeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  schemeTitle: {
    flex: 1,
    marginRight: 16,
  },
  schemeName: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  actionButtons: {
    alignItems: 'flex-end',
  },
  applyButton: {
    borderRadius: 8,
    marginBottom: 8,
  },
  applyButtonText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: 'bold',
  },
  learnMoreText: {
    color: COLORS.primary,
    fontSize: 12,
  },
  schemeDescription: {
    color: COLORS.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  schemeDetails: {
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flex: 1,
    marginRight: 16,
  },
  detailLabel: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  detailValue: {
    color: COLORS.text,
    fontWeight: '500',
  },
  infoCard: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },
  infoTitle: {
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  infoText: {
    color: COLORS.textSecondary,
    marginBottom: 20,
    lineHeight: 20,
  },
  checkButton: {
    backgroundColor: COLORS.primary,
  },
  documentsList: {
    marginTop: 16,
    gap: 8,
  },
  documentItem: {
    color: COLORS.text,
    fontSize: 14,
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

export default GovernmentSchemesModal;