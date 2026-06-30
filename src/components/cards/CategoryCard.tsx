import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  startingPrice: number;
  serviceCount: number;
  onPress: (id: string) => void;
}

export default function CategoryCard({
  id,
  name,
  description,
  icon,
  startingPrice,
  serviceCount,
  onPress,
}: CategoryCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(id)}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.description} numberOfLines={1}>
        {description}
      </Text>
      <View style={styles.footer}>
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>From</Text>
          <Text style={styles.price}>₹{startingPrice}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{serviceCount} services</Text>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: {
    fontSize: 36,
    marginBottom: 8,
  },
  name: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceSection: {
    gap: 2,
  },
  priceLabel: {
    color: Colors.textSecondary,
    fontSize: 10,
  },
  price: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: Colors.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '600',
  },
});
