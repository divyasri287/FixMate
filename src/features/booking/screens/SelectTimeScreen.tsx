import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import TimeSlotCard from '../../../components/cards/TimeSlotCard';
import SectionHeader from '../../../components/common/SectionHeader';
import { TIME_SLOTS, PERIOD_INFO } from '../../../constants/mock/timeSlots';
import styles from './styles';

interface SelectTimeScreenProps {
  selectedDate: string;
  onTimeSelect: (time: string) => void;
  onBackPress: () => void;
  onContinue: (time: string) => void;
}

const groupByPeriod = (slots: any[]) => {
  const grouped: any = {};
  slots.forEach((slot) => {
    if (!grouped[slot.period]) {
      grouped[slot.period] = [];
    }
    grouped[slot.period].push(slot);
  });
  return grouped;
};

export default function SelectTimeScreen({
  selectedDate,
  onTimeSelect,
  onBackPress,
  onContinue,
}: SelectTimeScreenProps) {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const groupedSlots = groupByPeriod(TIME_SLOTS);
  const periods = ['morning', 'afternoon', 'evening', 'night'] as const;

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.backHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Select Time</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Info */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>
            {selectedDate} - Choose your preferred time
          </Text>
        </View>

        {/* Time Slots by Period */}
        {periods.map((period) => {
          const slots = groupedSlots[period] || [];
          if (slots.length === 0) return null;

          const info = PERIOD_INFO[period];
          return (
            <View key={period} style={styles.periodSection}>
              <View style={styles.periodHeader}>
                <Text style={styles.periodIcon}>{info.icon}</Text>
                <Text style={styles.periodName}>{info.label}</Text>
                <Text style={styles.periodTime}>{info.hours}</Text>
              </View>
              <View style={styles.timeSlotsGrid}>
                {slots.map((slot) => (
                  <View key={slot.id} style={styles.timeSlot}>
                    <TimeSlotCard
                      time={slot.time}
                      available={slot.available}
                      selected={selectedTime === slot.id}
                      onPress={() => {
                        setSelectedTime(slot.id);
                        onTimeSelect(slot.time);
                      }}
                    />
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={[
            styles.primaryButton,
            !selectedTime && { opacity: 0.5 },
          ]}
          onPress={() => {
            const slot = TIME_SLOTS.find((s) => s.id === selectedTime);
            if (slot) onContinue(slot.time);
          }}
          disabled={!selectedTime}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>
            {selectedTime ? 'Continue' : 'Select a Time Slot'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
