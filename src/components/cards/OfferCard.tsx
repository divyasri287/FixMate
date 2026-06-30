import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface OfferCardProps {
  code: string;
  discount: string;
  description: string;
  expiryDays: number;
  onCopy?: () => void;
}

export default function OfferCard({
  code,
  discount,
  description,
  expiryDays,
  onCopy,
}: OfferCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View>
          <Text style={styles.discount}>{discount} OFF</Text>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.expiry}>Expires in {expiryDays} days</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.codeSection}
        onPress={onCopy}
        activeOpacity={0.7}
      >
        <Text style={styles.codeLabel}>CODE</Text>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.copyText}>Tap to copy</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.accent,
    borderLeftWidth: 4,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  leftSection: {
    flex: 1,
  },
  discount: {
    color: Colors.accent,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  description: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  expiry: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  codeSection: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.08)',
  },
  codeLabel: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 1,
  },
  code: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: 1,
  },
  copyText: {
    color: Colors.accent,
    fontSize: 10,
    fontWeight: '600',
  },
});
