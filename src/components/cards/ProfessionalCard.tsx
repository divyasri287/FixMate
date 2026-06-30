import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface ProfessionalCardProps {
  name: string;
  experience: string;
  rating: number;
  reviews: number;
  distance: string;
  available: boolean;
  icon: string;
  onPress?: () => void;
}

export default function ProfessionalCard({
  name,
  experience,
  rating,
  reviews,
  distance,
  available,
  icon,
  onPress,
}: ProfessionalCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>{icon}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.experience}>{experience}</Text>
          </View>
        </View>
        <View style={[styles.availableBadge, available && styles.availableActive]}>
          <Text style={styles.availableText}>
            {available ? '🟢 Available' : '⭕ Busy'}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.ratingSection}>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.rating}>{rating}</Text>
          <Text style={styles.reviews}>({reviews})</Text>
        </View>
        <Text style={styles.distance}>📍 {distance}</Text>
        <TouchableOpacity style={styles.bookButton}>
          <Text style={styles.bookButtonText}>Book</Text>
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
    marginRight: 12,
    width: 200,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    marginBottom: 12,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarIcon: {
    fontSize: 24,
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
    fontSize: 12,
  },
  availableBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  availableActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
  },
  availableText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 10,
    gap: 8,
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  star: {
    fontSize: 12,
  },
  rating: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  reviews: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  distance: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  bookButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 2,
  },
  bookButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
