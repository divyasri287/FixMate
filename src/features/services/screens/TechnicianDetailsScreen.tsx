import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import { TECHNICIANS } from '../../../constants/mock/technicians';
import { REVIEWS } from '../../../constants/mock/reviews';
import TechnicianCard from '../../../components/cards/TechnicianCard';
import RatingCard from '../../../components/cards/RatingCard';
import ReviewCard from '../../../components/cards/ReviewCard';
import PriceCard from '../../../components/cards/PriceCard';
import SectionHeader from '../../../components/common/SectionHeader';
import styles from './styles';

interface TechnicianDetailsScreenProps {
  technicianId: string;
  onBackPress: () => void;
  onBookPress: () => void;
}

export default function TechnicianDetailsScreen({
  technicianId,
  onBackPress,
  onBookPress,
}: TechnicianDetailsScreenProps) {
  const technician = TECHNICIANS.find((t) => t.id === technicianId);

  if (!technician) {
    return (
      <SafeAreaView style={styles.page}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Technician not found</Text>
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
          <Text style={styles.headerTitle}>Technician Profile</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileIcon}>{technician.icon}</Text>
              {technician.verified && (
                <View style={styles.verifiedBadge}>✓</View>
              )}
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{technician.name}</Text>
              <Text style={styles.profileSpecialization}>
                {technician.specialization}
              </Text>
              <Text style={styles.profileDescription}>
                {technician.description}
              </Text>
            </View>
          </View>
        </View>

        {/* Rating */}
        <SectionHeader title="Rating & Experience" />
        <RatingCard
          rating={technician.rating}
          reviewCount={technician.reviewCount}
          completedJobs={technician.completedJobs}
        />

        {/* Service Charge */}
        <SectionHeader title="Service Charge" />
        <PriceCard basePrice={technician.serviceCharge} />

        {/* Experience & Skills */}
        <SectionHeader title="Experience & Skills" />
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Experience</Text>
            <Text style={styles.infoValue}>{technician.experience} years</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Distance</Text>
            <Text style={styles.infoValue}>{technician.distance}</Text>
          </View>
        </View>

        {/* Skills */}
        <SectionHeader title="Skills" />
        <View style={styles.tagsContainer}>
          {technician.skills.map((skill, idx) => (
            <View key={idx} style={styles.tag}>
              <Text style={styles.tagText}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Languages */}
        <SectionHeader title="Languages" />
        <View style={styles.tagsContainer}>
          {technician.languages.map((lang, idx) => (
            <View key={idx} style={styles.tag}>
              <Text style={styles.tagText}>{lang}</Text>
            </View>
          ))}
        </View>

        {/* Certificates */}
        <SectionHeader title="Certificates" />
        <View style={styles.certificatesContainer}>
          {technician.certificates.map((cert, idx) => (
            <View key={idx} style={styles.certificateItem}>
              <Text style={styles.certificateIcon}>🏆</Text>
              <Text style={styles.certificateText}>{cert}</Text>
            </View>
          ))}
        </View>

        {/* Reviews */}
        <SectionHeader title="Customer Reviews" />
        {REVIEWS.slice(0, 2).map((review) => (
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

        {/* Book Button */}
        <TouchableOpacity
          style={styles.bookNowButton}
          onPress={onBookPress}
          activeOpacity={0.8}
        >
          <Text style={styles.bookNowButtonText}>Book Technician</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
