import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Colors } from '../../constants/colors';

interface DateCardProps {
  date: string;
  label: string;
  icon: string;
  selected?: boolean;
  onPress: () => void;
}

export default function DateCard({
  date,
  label,
  icon,
  selected = false,
  onPress,
}: DateCardProps) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        selected && styles.cardSelected,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.date, selected && styles.dateSelected]}>
        {date}
      </Text>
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
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    position: 'relative',
  },
  cardSelected: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  icon: {
    fontSize: 24,
    marginBottom: 6,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  date: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  dateSelected: {
    color: Colors.white,
  },
  selectedIndicator: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
