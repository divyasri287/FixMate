import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface RatingCardProps {
  rating: number;
  reviewCount: number;
  completedJobs?: number;
}

export default function RatingCard({
  rating,
  reviewCount,
  completedJobs,
}: RatingCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.ratingSection}>
        <Text style={styles.rating}>{rating}</Text>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Text
              key={i}
              style={[
                styles.star,
                i <= Math.floor(rating) ? styles.starFilled : {},
              ]}
            >
              ★
            </Text>
          ))}
        </View>
        <Text style={styles.reviewCount}>{reviewCount} reviews</Text>
      </View>
      {completedJobs && (
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{completedJobs}</Text>
            <Text style={styles.statLabel}>Jobs Done</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statNumber}>✓</Text>
            <Text style={styles.statLabel}>Verified</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  ratingSection: {
    alignItems: 'center',
    marginBottom: 12,
  },
  rating: {
    color: Colors.white,
    fontSize: 48,
    fontWeight: '800',
  },
  stars: {
    flexDirection: 'row',
    gap: 4,
    marginVertical: 8,
  },
  star: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 18,
  },
  starFilled: {
    color: Colors.warning,
  },
  reviewCount: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 12,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
});
