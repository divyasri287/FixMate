import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface ServiceCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  price: number;
  duration: string;
  rating: number;
  reviewCount: number;
  onPress: (id: string) => void;
  onBook?: (id: string) => void;
}

export default function ServiceListCard({
  id,
  name,
  description,
  icon,
  price,
  duration,
  rating,
  reviewCount,
  onPress,
  onBook,
}: ServiceCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(id)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.content}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.description} numberOfLines={1}>
            {description}
          </Text>
          <View style={styles.meta}>
            <View style={styles.rating}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.ratingText}>{rating}</Text>
              <Text style={styles.reviewCount}>({reviewCount})</Text>
            </View>
            <Text style={styles.duration}>⏱ {duration}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{price}</Text>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => onBook?.(id)}
          activeOpacity={0.8}
        >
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
    marginBottom: 12,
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
  },
  name: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  star: {
    fontSize: 12,
  },
  ratingText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  reviewCount: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  duration: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 12,
  },
  price: {
    color: Colors.accent,
    fontSize: 16,
    fontWeight: '700',
  },
  bookButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  bookButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
