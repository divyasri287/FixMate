import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface BookingCardProps {
  serviceName: string;
  technicianName: string;
  icon: string;
  price: number;
  duration: string;
  onPress: () => void;
}

export default function BookingCard({
  serviceName,
  technicianName,
  icon,
  price,
  duration,
  onPress,
}: BookingCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.content}>
          <Text style={styles.serviceName}>{serviceName}</Text>
          <Text style={styles.technicianName}>With {technicianName}</Text>
        </View>
      </View>
      <View style={styles.footer}>
        <View>
          <Text style={styles.label}>Price</Text>
          <Text style={styles.price}>₹{price}</Text>
        </View>
        <View>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.duration}>{duration}</Text>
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
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  icon: {
    fontSize: 40,
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  serviceName: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  technicianName: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    gap: 24,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  price: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
  duration: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
});
