import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface PriceBreakdownProps {
  basePrice: number;
  discount?: number;
  taxes?: number;
}

export default function PriceCard({
  basePrice,
  discount = 0,
  taxes = 0,
}: PriceBreakdownProps) {
  const total = basePrice - discount + taxes;

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>Service Price</Text>
        <Text style={styles.value}>₹{basePrice}</Text>
      </View>
      {discount > 0 && (
        <View style={[styles.row, styles.discountRow]}>
          <Text style={[styles.label, styles.discountLabel]}>Discount</Text>
          <Text style={[styles.value, styles.discountValue]}>-₹{discount}</Text>
        </View>
      )}
      {taxes > 0 && (
        <View style={styles.row}>
          <Text style={styles.label}>Taxes & Charges</Text>
          <Text style={styles.value}>₹{taxes}</Text>
        </View>
      )}
      <View style={[styles.row, styles.totalRow]}>
        <Text style={styles.totalLabel}>Total Amount</Text>
        <Text style={styles.totalValue}>₹{total}</Text>
      </View>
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  value: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  discountRow: {
    marginBottom: 10,
    paddingBottom: 10,
  },
  discountLabel: {
    color: Colors.success,
  },
  discountValue: {
    color: Colors.success,
    fontWeight: '700',
  },
  totalRow: {
    borderBottomWidth: 0,
    marginBottom: 0,
    paddingBottom: 0,
  },
  totalLabel: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  totalValue: {
    color: Colors.accent,
    fontSize: 18,
    fontWeight: '800',
  },
});
