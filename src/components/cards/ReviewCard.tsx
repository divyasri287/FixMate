import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface ReviewCardProps {
  authorName: string;
  rating: number;
  title: string;
  description: string;
  date: string;
  verified: boolean;
  helpfulCount: number;
  icon: string;
}

export default function ReviewCard({
  authorName,
  rating,
  title,
  description,
  date,
  verified,
  helpfulCount,
  icon,
}: ReviewCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.authorSection}>
          <Text style={styles.authorIcon}>{icon}</Text>
          <View style={styles.authorInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.authorName}>{authorName}</Text>
              {verified && <Text style={styles.verifiedBadge}>✓ Verified</Text>}
            </View>
            <Text style={styles.date}>{date}</Text>
          </View>
        </View>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Text
              key={i}
              style={[
                styles.star,
                i <= rating ? styles.starFilled : {},
              ]}
            >
              ★
            </Text>
          ))}
        </View>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.footer}>
        <Text style={styles.helpful}>👍 {helpfulCount} found this helpful</Text>
      </View>
    </View>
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
  authorSection: {
    flexDirection: 'row',
    flex: 1,
  },
  authorIcon: {
    fontSize: 32,
    marginRight: 10,
  },
  authorInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  authorName: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  verifiedBadge: {
    color: Colors.success,
    fontSize: 10,
    fontWeight: '600',
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  star: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 14,
  },
  starFilled: {
    color: Colors.warning,
  },
  title: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 10,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 8,
  },
  helpful: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
});
