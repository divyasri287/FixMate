import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import { SERVICES } from '../../../constants/mock/services';
import ServiceListCard from '../../../components/cards/ServiceListCard';
import SectionHeader from '../../../components/common/SectionHeader';
import styles from './styles';

interface CategoryDetailsScreenProps {
  categoryId: string;
  categoryName: string;
  onServicePress: (serviceId: string) => void;
  onBackPress: () => void;
}

export default function CategoryDetailsScreen({
  categoryId,
  categoryName,
  onServicePress,
  onBackPress,
}: CategoryDetailsScreenProps) {
  const categoryServices = SERVICES.filter(
    (service) => service.categoryId === categoryId
  );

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
          <Text style={styles.headerTitle}>{categoryName}</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Services List */}
        <View style={styles.servicesContainer}>
          {categoryServices.map((service) => (
            <ServiceListCard
              key={service.id}
              id={service.id}
              name={service.name}
              description={service.description}
              icon={service.icon}
              price={service.price}
              duration={service.duration}
              rating={service.rating}
              reviewCount={service.reviewCount}
              onPress={() => onServicePress(service.id)}
              onBook={() => console.log('Book:', service.name)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
