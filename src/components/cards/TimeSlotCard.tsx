import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface TimeSlotCardProps {
  time: string;
  available: boolean;
  selected?: boolean;
  onPress: () => void;
}

export default function TimeSlotCard({
  time,
  available,
  selected = false,
  onPress,
}: TimeSlotCardProps) {
  if (!available) {
    return (
      <TouchableOpacity
        style={[styles.slot, styles.slotDisabled]}
        disabled
      >
        <Text style={[styles.time, styles.timeDisabled]}>{time}</Text>
        <Text style={styles.unavailable}>Unavailable</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.slot,
        selected && styles.slotSelected,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.time, selected && styles.timeSelected]}>
        {time}
      </Text>
      {selected && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  slot: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: Colors.surface,
    marginRight: 8,
    marginBottom: 8,
    minWidth: 80,
    alignItems: 'center',
    position: 'relative',
  },
  slotSelected: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  slotDisabled: {
    opacity: 0.5,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  time: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  timeSelected: {
    color: Colors.white,
  },
  timeDisabled: {
    color: Colors.textSecondary,
  },
  unavailable: {
    color: Colors.textSecondary,
    fontSize: 9,
    marginTop: 2,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
});
