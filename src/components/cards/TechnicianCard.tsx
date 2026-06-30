import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface TechnicianCardProps {
  id: string;
  name: string;
  icon: string;
  rating: number;
  reviewCount: number;
  experience: number;
  distance: string;
  available: boolean;
  verified: boolean;
  onPress: (id: string) => void;
}

export default function TechnicianCard({
  id,
  name,
  icon,
  rating,
  reviewCount,
  experience,
  distance,
  available,
  verified,
  onPress,
}: TechnicianCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(id)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.icon}>{icon}</Text>
          {verified && <View style={styles.verifiedBadge}>✓</View>}
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.experience}>{experience} years experience</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.rating}>{rating}</Text>
            <Text style={styles.reviewCount}>({reviewCount})</Text>
          </View>
        </View>
        <View
          style={[
            styles.availableBadge,
            available && styles.availableActive,
          ]}
        >
          <Text style={styles.availableText}>
            {available ? '🟢' : '⭕'}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.distance}>📍 {distance}</Text>
        <TouchableOpacity style={styles.bookButton} activeOpacity={0.8}>
          <Text style={styles.bookButtonText}>View</Text>
        </TouchableOpacity>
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
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: Colors.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    position: 'relative',
  },
  icon: {
    fontSize: 28,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  experience: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  star: {
    fontSize: 11,
  },
  rating: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '600',
  },
  reviewCount: {
    color: Colors.textSecondary,
    fontSize: 10,
  },
  availableBadge: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  availableActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
  },
  availableText: {
    fontSize: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 10,
  },
  distance: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  bookButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  bookButtonText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
});
