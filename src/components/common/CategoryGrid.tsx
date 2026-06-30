import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

interface Category {
  id: string;
  name: string;
  icon: string;
}

const CATEGORIES: Category[] = [
  { id: '1', name: 'Electrician', icon: '⚡' },
  { id: '2', name: 'Plumber', icon: '🔧' },
  { id: '3', name: 'AC Service', icon: '❄️' },
  { id: '4', name: 'Cleaning', icon: '🧹' },
  { id: '5', name: 'Painting', icon: '🎨' },
  { id: '6', name: 'Pest Control', icon: '🐛' },
  { id: '7', name: 'Appliance', icon: '🍳' },
  { id: '8', name: 'Carpenter', icon: '🪛' },
  { id: '9', name: 'More', icon: '➕' },
];

interface CategoryGridProps {
  onCategoryPress?: (category: Category) => void;
}

const CategoryCardItem = React.memo(({ category, onPress }: { category: Category; onPress?: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.88, // bounce down
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      style={styles.categoryCard}
      accessibilityRole="button"
      accessibilityLabel={`${category.name} service category`}
    >
      <Animated.View style={[styles.iconContainer, { transform: [{ scale }] }]}>
        <Text style={styles.icon}>{category.icon}</Text>
      </Animated.View>
      <Text style={styles.categoryName} numberOfLines={1}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
});

export default function CategoryGrid({ onCategoryPress }: CategoryGridProps) {
  return (
    <View style={styles.container}>
      {CATEGORIES.map((category) => (
        <CategoryCardItem
          key={category.id}
          category={category}
          onPress={() => onCategoryPress?.(category)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginBottom: 24,
  },
  categoryCard: {
    alignItems: 'center',
    width: '30%', // Fits 3 items perfectly per row
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(109, 40, 217, 0.12)', // PrimarySoft
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#6D28D9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  icon: {
    fontSize: 28,
  },
  categoryName: {
    color: '#0F172A', // Dark
    fontSize: 12,
    fontWeight: '600', // Subheading 600
    textAlign: 'center',
  },
});
