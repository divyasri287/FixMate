import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import { CATEGORIES } from '../../../constants/mock/categories';
import CategoryCard from '../../../components/cards/CategoryCard';
import SectionHeader from '../../../components/common/SectionHeader';
import styles from './styles';

interface ServiceCategoriesScreenProps {
  onCategoryPress: (categoryId: string) => void;
}

export default function ServiceCategoriesScreen({
  onCategoryPress,
}: ServiceCategoriesScreenProps) {
  const [searchText, setSearchText] = useState('');

  const filteredCategories = CATEGORIES.filter((cat) =>
    cat.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Services</Text>
          <Text style={styles.headerSubtitle}>Choose a service category</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Search services...</Text>
        </View>

        {/* Categories Grid */}
        <View style={styles.categoriesContainer}>
          {filteredCategories.map((category) => (
            <View key={category.id} style={styles.categoryGridItem}>
              <CategoryCard
                id={category.id}
                name={category.name}
                description={category.description}
                icon={category.icon}
                startingPrice={category.startingPrice}
                serviceCount={category.serviceCount}
                onPress={() => onCategoryPress(category.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
