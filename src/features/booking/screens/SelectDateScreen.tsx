import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import DateCard from '../../../components/cards/DateCard';
import SectionHeader from '../../../components/common/SectionHeader';
import styles from './styles';

interface SelectDateScreenProps {
  onDateSelect: (date: string) => void;
  onBackPress: () => void;
  onContinue: (date: string) => void;
}

const getDates = () => {
  const dates = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const fullDate = date.toISOString().split('T')[0];

    let label = '';
    if (i === 0) label = 'Today';
    else if (i === 1) label = 'Tomorrow';
    else label = day;

    dates.push({
      id: fullDate,
      date: dateStr,
      label,
      icon: i === 0 ? '📅' : i === 1 ? '🌅' : date.getDay() === 0 || date.getDay() === 6 ? '🎉' : '📆',
    });
  }
  
  return dates;
};

export default function SelectDateScreen({
  onDateSelect,
  onBackPress,
  onContinue,
}: SelectDateScreenProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const dates = getDates();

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
          <Text style={styles.headerTitle}>Select Date</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Info */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>
            Choose your preferred date for the service
          </Text>
        </View>

        {/* Date Selection */}
        <View style={styles.grid}>
          {dates.map((dateOption) => (
            <View key={dateOption.id} style={styles.gridItem}>
              <DateCard
                date={dateOption.date}
                label={dateOption.label}
                icon={dateOption.icon}
                selected={selectedDate === dateOption.id}
                onPress={() => {
                  setSelectedDate(dateOption.id);
                  onDateSelect(dateOption.id);
                }}
              />
            </View>
          ))}
        </View>

        {/* Weekend Info */}
        <View style={styles.section}>
          <View style={{
            backgroundColor: '#1A2633',
            padding: 12,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.08)',
          }}>
            <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700', marginBottom: 4 }}>
              🎉 Weekend Special
            </Text>
            <Text style={{ color: '#8899AA', fontSize: 12 }}>
              Book weekend services and get 10% discount
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={[
            styles.primaryButton,
            !selectedDate && { opacity: 0.5 },
          ]}
          onPress={() => selectedDate && onContinue(selectedDate)}
          disabled={!selectedDate}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>
            {selectedDate ? 'Continue' : 'Select a Date'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
