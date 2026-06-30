import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface SummaryCardProps {
  label: string;
  value: string;
  icon?: string;
  highlighted?: boolean;
}

export default function SummaryCard({
  label,
  value,
  icon,
  highlighted = false,
}: SummaryCardProps) {
  return (
    <View
      style={[
        styles.card,
        highlighted && styles.cardHighlighted,
      ]}
    >
      <View style={styles.labelSection}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text
          style={[
            styles.label,
            highlighted && styles.labelHighlighted,
          ]}
        >
          {label}
        </Text>
      </View>
      <Text
        style={[
          styles.value,
          highlighted && styles.valueHighlighted,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  cardHighlighted: {
    backgroundColor: Colors.accentSoft,
    borderColor: Colors.accent,
  },
  labelSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 16,
    marginRight: 8,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 12,
    flex: 1,
  },
  labelHighlighted: {
    color: Colors.accent,
    fontWeight: '600',
  },
  value: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  valueHighlighted: {
    color: Colors.accent,
    fontSize: 16,
  },
});
