import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface SuccessCardProps {
  bookingId: string;
  technicianName: string;
  date: string;
  time: string;
  onTrack: () => void;
  onDownload: () => void;
  onHome: () => void;
}

export default function SuccessCard({
  bookingId,
  technicianName,
  date,
  time,
  onTrack,
  onDownload,
  onHome,
}: SuccessCardProps) {
  return (
    <View style={styles.card}>
      {/* Success Icon */}
      <View style={styles.iconContainer}>
        <Text style={styles.successIcon}>✓</Text>
      </View>

      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.subtitle}>Your service is scheduled</Text>

      {/* Booking Details */}
      <View style={styles.detailsContainer}>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Booking ID</Text>
          <Text style={styles.detailValue}>{bookingId}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Technician</Text>
          <Text style={styles.detailValue}>{technicianName}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Scheduled For</Text>
          <Text style={styles.detailValue}>
            {date}, {time}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={onDownload}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>📄 Invoice</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onTrack}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Track Booking</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={onHome}
        activeOpacity={0.8}
      >
        <Text style={styles.homeButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successIcon: {
    color: Colors.white,
    fontSize: 40,
    fontWeight: '800',
  },
  title: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginBottom: 20,
    textAlign: 'center',
  },
  detailsContainer: {
    width: '100%',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  detail: {
    alignItems: 'center',
  },
  detailLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 4,
  },
  detailValue: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginVertical: 12,
  },
  buttonsContainer: {
    width: '100%',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    borderRadius: 10,
  },
  primaryButtonText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: Colors.surface,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  secondaryButtonText: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  homeButton: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  homeButtonText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});
