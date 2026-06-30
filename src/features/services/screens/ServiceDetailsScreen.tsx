import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import { SERVICES } from '../../../constants/mock/services';
import { REVIEWS } from '../../../constants/mock/reviews';
import { FAQ_DATA } from '../../../constants/mock/faq';
import RatingCard from '../../../components/cards/RatingCard';
import ReviewCard from '../../../components/cards/ReviewCard';
import FAQCard from '../../../components/cards/FAQCard';
import PriceCard from '../../../components/cards/PriceCard';
import SectionHeader from '../../../components/common/SectionHeader';
import styles from './styles';

interface ServiceDetailsScreenProps {
  serviceId: string;
  onTechnicianPress: () => void;
  onBackPress: () => void;
}

export default function ServiceDetailsScreen({
  serviceId,
  onTechnicianPress,
  onBackPress,
}: ServiceDetailsScreenProps) {
  const service = SERVICES.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <SafeAreaView style={styles.page}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Service not found</Text>
        </View>
      </SafeAreaView>
    );
  }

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
          <Text style={styles.headerTitle}>{service.name}</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Service Header Image */}
        <View style={styles.headerImage}>
          <Text style={styles.largeIcon}>{service.icon}</Text>
        </View>

        {/* Service Info */}
        <View style={styles.infoSection}>
          <Text style={styles.serviceName}>{service.name}</Text>
          <Text style={styles.serviceDescription}>{service.description}</Text>
        </View>

        {/* Rating */}
        <SectionHeader title="Rating & Reviews" />
        <RatingCard
          rating={service.rating}
          reviewCount={service.reviewCount}
          completedJobs={service.completedJobs}
        />

        {/* Price Breakdown */}
        <SectionHeader title="Price Breakdown" />
        <PriceCard basePrice={service.price} taxes={Math.round(service.price * 0.18)} />

        {/* Service Includes */}
        <SectionHeader title="Service Includes" />
        <View style={styles.listContainer}>
          {service.includes.map((item, idx) => (
            <View key={idx} style={styles.listItem}>
              <Text style={styles.listIcon}>✓</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Service Excludes */}
        <SectionHeader title="Service Excludes" />
        <View style={styles.listContainer}>
          {service.excludes.map((item, idx) => (
            <View key={idx} style={styles.listItem}>
              <Text style={styles.listIcon}>✗</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Duration */}
        <SectionHeader title="Estimated Duration" />
        <View style={styles.durationCard}>
          <Text style={styles.durationIcon}>⏱</Text>
          <Text style={styles.durationText}>{service.duration}</Text>
        </View>

        {/* Reviews */}
        <SectionHeader title="Customer Reviews" />
        {REVIEWS.slice(0, 3).map((review) => (
          <ReviewCard
            key={review.id}
            authorName={review.authorName}
            rating={review.rating}
            title={review.title}
            description={review.description}
            date={review.date}
            verified={review.verified}
            helpfulCount={review.helpfulCount}
            icon={review.icon}
          />
        ))}

        {/* FAQ */}
        <SectionHeader title="Frequently Asked Questions" />
        {FAQ_DATA.slice(0, 3).map((faq) => (
          <FAQCard key={faq.id} question={faq.question} answer={faq.answer} />
        ))}

        {/* Book Now Button */}
        <TouchableOpacity
          style={styles.bookNowButton}
          onPress={onTechnicianPress}
          activeOpacity={0.8}
        >
          <Text style={styles.bookNowButtonText}>Book Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
