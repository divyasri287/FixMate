import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface AddressCardProps {
  type: 'home' | 'office' | 'other';
  title: string;
  fullAddress: string;
  landmark?: string;
  isDefault: boolean;
  icon: string;
  selected?: boolean;
  onPress: () => void;
}

export default function AddressCard({
  type,
  title,
  fullAddress,
  landmark,
  isDefault,
  icon,
  selected = false,
  onPress,
}: AddressCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.cardSelected]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{title}</Text>
            {isDefault && (
              <View style={styles.defaultBadge}>
                <Text style={styles.defaultBadgeText}>Default</Text>
              </View>
            )}
          </View>
          <Text style={styles.address} numberOfLines={1}>
            {fullAddress}
          </Text>
          {landmark && (
            <Text style={styles.landmark}>📍 {landmark}</Text>
          )}
        </View>
      </View>

      {selected && (
        <View style={styles.selectedIndicator}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
  },
  cardSelected: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(108, 99, 255, 0.08)',
  },
  header: {
    flexDirection: 'row',
    flex: 1,
  },
  icon: {
    fontSize: 28,
    marginRight: 10,
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  title: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  defaultBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: Colors.accent,
    borderRadius: 4,
  },
  defaultBadgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '700',
  },
  address: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 4,
  },
  landmark: {
    color: Colors.textSecondary,
    fontSize: 10,
  },
  selectedIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
