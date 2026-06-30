import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import BookingCard from '../../../components/cards/BookingCard';
import SectionHeader from '../../../components/common/SectionHeader';
import styles from './styles';

interface BookingScreenProps {
  serviceName: string;
  servicIcon: string;
  technicianName: string;
  price: number;
  duration: string;
  availableSlots: number;
  onSelectDate: () => void;
  onBackPress: () => void;
}

export default function BookingScreen({
  serviceName,
  servicIcon,
  technicianName,
  price,
  duration,
  availableSlots,
  onSelectDate,
  onBackPress,
}: BookingScreenProps) {
  return (
    <SafeAreaView style={styles.page}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.backHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Confirm Booking</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Booking Card */}
        <View style={styles.section}>
          <BookingCard
            serviceName={serviceName}
            technicianName={technicianName}
            icon={servicIcon}
            price={price}
            duration={duration}
            onPress={() => {}}
          />
        </View>

        {/* Available Slots */}
        <View style={styles.section}>
          <SectionHeader title="Availability" />
          <View style={{
            backgroundColor: '#1A2633',
            padding: 12,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.08)',
          }}>
            <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700', marginBottom: 4 }}>
              📅 Available Slots
            </Text>
            <Text style={{ color: '#6C63FF', fontSize: 14, fontWeight: '700' }}>
              {availableSlots} slots available
            </Text>
          </View>
        </View>

        {/* Why Book */}
        <View style={styles.section}>
          <SectionHeader title="Why Book with Us?" />
          <View style={styles.cardsContainer}>
            <View style={{ 
              backgroundColor: '#111D3A', 
              padding: 12, 
              borderRadius: 12,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.08)',
              marginBottom: 0,
              gap: 8,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>✓ Verified Technicians</Text>
              <Text style={{ color: '#8899AA', fontSize: 12 }}>All technicians are background verified</Text>
            </View>
            <View style={{ 
              backgroundColor: '#111D3A', 
              padding: 12, 
              borderRadius: 12,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.08)',
              marginBottom: 0,
              gap: 8,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>✓ Satisfaction Guarantee</Text>
              <Text style={{ color: '#8899AA', fontSize: 12 }}>Free rework if not satisfied</Text>
            </View>
            <View style={{ 
              backgroundColor: '#111D3A', 
              padding: 12, 
              borderRadius: 12,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.08)',
              marginBottom: 0,
              gap: 8,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>✓ 24/7 Support</Text>
              <Text style={{ color: '#8899AA', fontSize: 12 }}>Get help anytime you need</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onSelectDate}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
