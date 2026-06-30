import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import { Colors } from '../../../constants/colors';
import SectionHeader from '../../../components/common/SectionHeader';
import FilterChip from '../../../components/common/FilterChip';

interface FilterBottomSheetProps {
  onApplyFilter: (filters: FilterState) => void;
  onClose: () => void;
}

export interface FilterState {
  priceRange: [number, number];
  rating: number;
  distance: number;
  availability: boolean;
  experience: number;
  sortBy: 'price' | 'rating' | 'distance' | 'popularity';
}

const PRICE_RANGES = ['₹0-500', '₹500-1000', '₹1000-2000', '₹2000+'];
const RATINGS = [4.5, 4.6, 4.7, 4.8, 4.9, 5.0];
const DISTANCES = [1, 2, 3, 5, 10];
const EXPERIENCES = [1, 3, 5, 7, 10];
const SORT_OPTIONS = [
  { label: 'Low Price', value: 'price' },
  { label: 'High Rating', value: 'rating' },
  { label: 'Nearest', value: 'distance' },
  { label: 'Most Popular', value: 'popularity' },
];

export default function FilterBottomSheet({
  onApplyFilter,
  onClose,
}: FilterBottomSheetProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 2000],
    rating: 0,
    distance: 10,
    availability: false,
    experience: 0,
    sortBy: 'popularity',
  });

  const handleApply = () => {
    onApplyFilter(filters);
    onClose();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Price Range */}
        <SectionHeader title="Price Range" />
        <View style={styles.chipsRow}>
          {PRICE_RANGES.map((range, idx) => (
            <FilterChip
              key={idx}
              label={range}
              selected={false}
              onPress={() => console.log('Select price:', range)}
            />
          ))}
        </View>

        {/* Rating */}
        <SectionHeader title="Minimum Rating" />
        <View style={styles.chipsRow}>
          {RATINGS.map((rating, idx) => (
            <FilterChip
              key={idx}
              label={`⭐ ${rating}`}
              selected={filters.rating === rating}
              onPress={() => setFilters({ ...filters, rating })}
            />
          ))}
        </View>

        {/* Distance */}
        <SectionHeader title="Distance" />
        <View style={styles.chipsRow}>
          {DISTANCES.map((distance, idx) => (
            <FilterChip
              key={idx}
              label={`${distance} km`}
              selected={filters.distance === distance}
              onPress={() => setFilters({ ...filters, distance })}
            />
          ))}
        </View>

        {/* Experience */}
        <SectionHeader title="Minimum Experience" />
        <View style={styles.chipsRow}>
          {EXPERIENCES.map((exp, idx) => (
            <FilterChip
              key={idx}
              label={`${exp} years`}
              selected={filters.experience === exp}
              onPress={() => setFilters({ ...filters, experience: exp })}
            />
          ))}
        </View>

        {/* Availability */}
        <SectionHeader title="Availability" />
        <TouchableOpacity
          style={[
            styles.checkboxRow,
            filters.availability && styles.checkboxRowSelected,
          ]}
          onPress={() => setFilters({ ...filters, availability: !filters.availability })}
        >
          <Text style={styles.checkboxIcon}>
            {filters.availability ? '✓' : '○'}
          </Text>
          <Text style={styles.checkboxLabel}>Available Now</Text>
        </TouchableOpacity>

        {/* Sort By */}
        <SectionHeader title="Sort By" />
        <View style={styles.chipsRow}>
          {SORT_OPTIONS.map((option, idx) => (
            <FilterChip
              key={idx}
              label={option.label}
              selected={filters.sortBy === option.value}
              onPress={() =>
                setFilters({
                  ...filters,
                  sortBy: option.value as FilterState['sortBy'],
                })
              }
            />
          ))}
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={onClose}
          activeOpacity={0.8}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={handleApply}
          activeOpacity={0.8}
        >
          <Text style={styles.applyButtonText}>Apply Filters</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    flexDirection: 'column',
  },
  content: {
    padding: 16,
    paddingBottom: 20,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  checkboxRowSelected: {
    backgroundColor: Colors.accentSoft,
    borderColor: Colors.accent,
  },
  checkboxIcon: {
    color: Colors.accent,
    fontSize: 18,
    fontWeight: '700',
    marginRight: 10,
  },
  checkboxLabel: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  resetButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  resetButtonText: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Colors.accent,
  },
  applyButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
