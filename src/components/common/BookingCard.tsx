import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface BookingCardProps {
  id: string;
  service: string;
  date: string;
  status: 'completed' | 'upcoming' | 'cancelled';
  amount: number;
  professional: string;
  onPress?: () => void;
}

const statusColors = {
  completed: { bg: 'rgba(34, 197, 94, 0.12)', text: Colors.success },
  upcoming: { bg: 'rgba(59, 130, 246, 0.12)', text: '#3B82F6' },
  cancelled: { bg: 'rgba(239, 68, 68, 0.12)', text: Colors.error },
};

export default function BookingCard({
  id,
  service,
  date,
  status,
  amount,
  professional,
  onPress,
}: BookingCardProps) {
  const colors = statusColors[status];
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.service}>{service}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
          <Text style={[styles.statusText, { color: colors.text }]}>
            {statusLabel}
          </Text>
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.footer}>
        <View>
          <Text style={styles.professionalLabel}>Professional</Text>
          <Text style={styles.professional}>{professional}</Text>
        </View>
        <View style={styles.amount}>
          <Text style={styles.amountLabel}>₹{amount}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  service: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginVertical: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  professionalLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 4,
  },
  professional: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  amountLabel: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
});
