import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface CouponCardProps {
  code: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  icon: string;
  minOrder: number;
  selected?: boolean;
  onPress: () => void;
}

export default function CouponCard({
  code,
  title,
  description,
  discount,
  discountType,
  icon,
  minOrder,
  selected = false,
  onPress,
}: CouponCardProps) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        selected && styles.cardSelected,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.icon}>{icon}</Text>
          <View style={styles.info}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description} numberOfLines={1}>
              {description}
            </Text>
          </View>
        </View>
        <View style={styles.footer}>
          <Text style={styles.code}>{code}</Text>
          <Text style={styles.minOrder}>Min ₹{minOrder}</Text>
        </View>
      </View>

      <View style={styles.discountSection}>
        <Text style={styles.discount}>
          {discount}
          {discountType === 'percentage' ? '%' : '₹'} OFF
        </Text>
        {selected && (
          <View style={styles.selectedCheckmark}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        )}
      </View>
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
    alignItems: 'center',
  },
  cardSelected: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(108, 99, 255, 0.08)',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  icon: {
    fontSize: 32,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  title: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  code: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.accentSoft,
    borderRadius: 4,
  },
  minOrder: {
    color: Colors.textSecondary,
    fontSize: 10,
  },
  discountSection: {
    alignItems: 'center',
    marginLeft: 12,
  },
  discount: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },
  selectedCheckmark: {
    marginTop: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
});
