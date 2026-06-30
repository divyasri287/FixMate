import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import SearchBar from '../../../components/common/SearchBar';
import SectionHeader from '../../../components/common/SectionHeader';
import PromoBanner from '../../../components/common/PromoBanner';
import CategoryGrid from '../../../components/common/CategoryGrid';
import ProfessionalCard from '../../../components/cards/ProfessionalCard';
import OfferCard from '../../../components/cards/OfferCard';
import EmergencyCard from '../../../components/common/EmergencyCard';
import AICard from '../../../components/common/AICard';
import {
  mockServices,
  mockProfessionals,
  mockOffers,
  mockBookings,
  mockReminders,
  mockPromos,
} from '../mock-data/mockData';
import styles from './styles';

type NavTab = 'Home' | 'Bookings' | 'Wallet' | 'Profile';

interface HomeScreenProps {
  onNavigationChange?: (tab: NavTab) => void;
}

// ── Custom Card Sub-Components ──────────────────────────────────────

// Popular Service Card with spring press animation
const PopularServiceCardItem = React.memo(({ service, onPress }: { service: any; onPress: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 40,
      bounciness: 3,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={`${service.title} service card, starting price ₹${service.startingPrice}, rated ${service.rating} stars`}
    >
      <Animated.View style={[styles.popCard, { transform: [{ scale }] }]}>
        <View style={styles.popIconContainer}>
          <Text style={styles.popIcon}>{service.icon}</Text>
        </View>
        <Text style={styles.popTitle} numberOfLines={1}>
          {service.title}
        </Text>
        <Text style={styles.popDesc} numberOfLines={1}>
          {service.description}
        </Text>
        <View style={styles.popFooter}>
          <Text style={styles.popPrice}>₹{service.startingPrice}</Text>
          <View style={styles.popRatingRow}>
            <Text>⭐</Text>
            <Text style={styles.popRatingText}>{service.rating}</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <Text style={styles.popBookingsText}>{service.reviews} bookings</Text>
          <Text style={styles.popArrow}>→</Text>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
});

// Recent Booking Card with status chip & spring animation
const RecentBookingCardItem = React.memo(({ booking, onPress }: { booking: any; onPress: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 40,
      bounciness: 3,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  const isUpcoming = booking.status === 'upcoming';
  const statusBg = isUpcoming ? 'rgba(109, 40, 217, 0.08)' : 'rgba(34, 197, 94, 0.08)';
  const statusColor = isUpcoming ? '#6D28D9' : '#22C55E';

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={`Booking details for ${booking.service} with ${booking.professional} scheduled on ${booking.date}`}
    >
      <Animated.View style={[styles.bookingCard, { transform: [{ scale }] }]}>
        <View style={styles.bookingHeader}>
          <View style={[styles.statusChip, { backgroundColor: statusBg }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>
              {booking.status.toUpperCase()}
            </Text>
          </View>
          <Text style={{ fontSize: 13, fontWeight: '700', color: '#0F172A' }}>₹{booking.amount}</Text>
        </View>

        <View style={styles.techRow}>
          <View style={styles.techIconContainer}>
            <Text style={styles.techIcon}>👨‍🔧</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.techName} numberOfLines={1}>
              {booking.professional}
            </Text>
            <Text style={styles.techRole} numberOfLines={1}>
              {booking.service}
            </Text>
          </View>
        </View>

        <Text style={styles.bookingTime}>📅 {booking.date}</Text>

        <View style={styles.bookingFooter}>
          <View style={styles.bookingRatingRow}>
            <Text style={styles.bookingStar}>⭐</Text>
            <Text style={styles.bookingRatingText}>4.9</Text>
          </View>
          <TouchableOpacity
            style={styles.bookingButton}
            onPress={onPress}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="View recent booking details"
          >
            <Text style={styles.bookingButtonText}>Details</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
});

// Recommended Service Card with spring press animation
const RecommendedServiceCardItem = React.memo(({ service, onPress }: { service: any; onPress: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 40,
      bounciness: 3,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={`Recommended: ${service.title}, starting price ₹${service.startingPrice}, rated ${service.rating} stars`}
    >
      <Animated.View style={[styles.recCard, { transform: [{ scale }] }]}>
        <View style={styles.recIconContainer}>
          <Text style={styles.recIcon}>{service.icon}</Text>
        </View>
        <View style={styles.recContent}>
          <Text style={styles.recTitle}>{service.title}</Text>
          <Text style={styles.recDesc} numberOfLines={1}>
            {service.description}
          </Text>
          <View style={styles.recMetaRow}>
            <View style={styles.recRating}>
              <Text style={styles.recStar}>⭐</Text>
              <Text style={styles.recRatingText}>{service.rating}</Text>
            </View>
            <Text style={styles.recPrice}>₹{service.startingPrice}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.recBookBtn}
          onPress={onPress}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`Book ${service.title}`}
        >
          <Text style={styles.recBookBtnText}>Book</Text>
        </TouchableOpacity>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
});

// ── HomeScreen Main Component ────────────────────────────────────────

export default function HomeScreen({ onNavigationChange }: HomeScreenProps) {
  // Staggered sequential fade-in animations
  const fadeAnims = useRef([
    new Animated.Value(0), // Section 1: Header + Search
    new Animated.Value(0), // Section 2: Banner + Categories
    new Animated.Value(0), // Section 3: Cards (AI & Emergency)
    new Animated.Value(0), // Section 4: Horizontal lists (Popular & Bookings)
    new Animated.Value(0), // Section 5: Recommended + Reminders + Referral
  ]).current;

  useEffect(() => {
    const animators = fadeAnims.map((anim, index) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 350,
        delay: index * 100,
        useNativeDriver: true,
      })
    );
    Animated.parallel(animators).start();
  }, []);

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        {/* Section 1: Header & Search Bar */}
        <Animated.View style={{ opacity: fadeAnims[0] }}>
          {/* Header with Circular Avatar, location chip & notification */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>🙋‍♂️</Text>
              </View>
              <View style={styles.greetingContainer}>
                <Text style={styles.greeting}>Good Morning 👋</Text>
                <Text style={styles.greetingName}>Welcome back, User</Text>
                <View style={styles.locationChip}>
                  <Text style={styles.locationIcon}>📍</Text>
                  <Text style={styles.location}>Bandra West, Mumbai</Text>
                </View>
              </View>
            </View>
            <View style={styles.headerIcons}>
              {/* Weather Widget */}
              <View style={styles.weatherChip}>
                <Text style={styles.weatherIcon}>☀️</Text>
                <Text style={styles.weatherText}>32°C</Text>
              </View>
              {/* Notification Button */}
              <TouchableOpacity
                style={styles.iconButton}
                activeOpacity={0.7}
                onPress={() => console.log('Open Notifications')}
              >
                <Text style={styles.iconButtonText}>🔔</Text>
                <View style={styles.notificationBadge}>
                  <Text style={styles.badgeText}>3</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Premium Glass Search Bar */}
          <SearchBar
            placeholder="Search for a service..."
            onSearch={(text) => console.log('Search:', text)}
            onVoicePress={() => console.log('Voice search')}
          />
        </Animated.View>

        {/* Section 2: Promo Banner & Category Grid */}
        <Animated.View style={{ opacity: fadeAnims[1] }}>
          {/* Auto-sliding Banner */}
          <PromoBanner
            items={mockPromos}
            onCtaPress={() => console.log('Claim offer')}
          />

          {/* 3x3 Category Grid */}
          <View style={styles.section}>
            <SectionHeader
              title="Categories"
              actionLabel="View all"
              onActionPress={() => console.log('View all services')}
            />
            <CategoryGrid
              onCategoryPress={(category) =>
                console.log('Selected category:', category.name)
              }
            />
          </View>
        </Animated.View>

        {/* Section 3: AI Assistant & Emergency Cards */}
        <Animated.View style={{ opacity: fadeAnims[2] }}>
          {/* Emergency Card */}
          <EmergencyCard onPress={() => console.log('Book emergency')} />

          {/* AI Assistant Card */}
          <AICard onPress={() => console.log('Open AI assistant')} />
        </Animated.View>

        {/* Section 4: Popular Services & Recent Bookings */}
        <Animated.View style={{ opacity: fadeAnims[3] }}>
          {/* Popular Services */}
          <View style={styles.section}>
            <SectionHeader
              title="Popular Services"
              actionLabel="See all"
              onActionPress={() => console.log('View all popular')}
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {mockServices.map((service) => (
                <PopularServiceCardItem
                  key={service.id}
                  service={service}
                  onPress={() => console.log('Selected Popular:', service.title)}
                />
              ))}
            </ScrollView>
          </View>

          {/* Recent Bookings */}
          <View style={styles.section}>
            <SectionHeader
              title="Recent Bookings"
              actionLabel="View all"
              onActionPress={() => console.log('View all bookings')}
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {mockBookings.map((booking) => (
                <RecentBookingCardItem
                  key={booking.id}
                  booking={booking}
                  onPress={() => console.log('Booking details:', booking.id)}
                />
              ))}
            </ScrollView>
          </View>
        </Animated.View>

        {/* Section 5: Recommended Services, Nearby Professionals, Coupons, Reminders & Referral */}
        <Animated.View style={{ opacity: fadeAnims[4] }}>
          {/* Recommended Services */}
          <View style={styles.section}>
            <SectionHeader
              title="Recommended Services"
              actionLabel="See all"
              onActionPress={() => console.log('View all recommended')}
            />
            <View>
              {mockServices.map((service) => (
                <RecommendedServiceCardItem
                  key={service.id}
                  service={service}
                  onPress={() => console.log('Selected Recommended:', service.title)}
                />
              ))}
            </View>
          </View>

          {/* Nearby Professionals */}
          <View style={styles.section}>
            <SectionHeader
              title="Nearby Professionals"
              actionLabel="See all"
              onActionPress={() => console.log('View all professionals')}
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {mockProfessionals.map((professional) => (
                <ProfessionalCard
                  key={professional.id}
                  name={professional.name}
                  experience={professional.experience}
                  rating={professional.rating}
                  reviews={professional.reviews}
                  distance={professional.distance}
                  available={professional.available}
                  icon={professional.icon}
                  onPress={() => console.log('Selected:', professional.name)}
                />
              ))}
            </ScrollView>
          </View>

          {/* Offers & Coupons */}
          <View style={styles.section}>
            <SectionHeader
              title="Offers & Coupons"
              actionLabel="Browse all"
              onActionPress={() => console.log('View all offers')}
            />
            {mockOffers.map((offer) => (
              <OfferCard
                key={offer.id}
                code={offer.code}
                discount={offer.discount}
                description={offer.description}
                expiryDays={offer.expiryDays}
                onCopy={() => console.log('Copied:', offer.code)}
              />
            ))}
          </View>

          {/* Home Maintenance Reminders */}
          <View style={styles.section}>
            <SectionHeader
              title="Home Maintenance Reminders"
              actionLabel="Snooze all"
              onActionPress={() => console.log('Snooze reminders')}
            />
            {mockReminders.map((reminder) => (
              <View key={reminder.id} style={styles.reminderCard}>
                <Text style={styles.reminderIcon}>{reminder.icon}</Text>
                <View style={styles.reminderContent}>
                  <Text style={styles.reminderTitle}>{reminder.title}</Text>
                  <Text style={styles.reminderDescription}>
                    {reminder.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Referral Banner */}
          <View style={styles.referralCard}>
            <Text style={styles.referralTitle}>Refer & Earn</Text>
            <Text style={styles.referralSubtitle}>
              Share with friends, earn rewards
            </Text>
            <TouchableOpacity
              style={styles.referralButton}
              activeOpacity={0.8}
              onPress={() => console.log('Referral')}
            >
              <Text style={styles.referralButtonText}>
                Share Referral Code
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
