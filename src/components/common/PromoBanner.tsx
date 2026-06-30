import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

interface PromoBannerProps {
  items?: Array<{ title: string; subtitle: string; icon: string }>;
  onCtaPress?: () => void;
}

export default function PromoBanner({ items, onCtaPress }: PromoBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const defaultItems = [
    { title: '50% OFF', subtitle: 'On AC Repair Services', icon: '❄️' },
    { title: 'FREE INSTALL', subtitle: 'Kitchen Appliances', icon: '🍳' },
    { title: 'REFERRAL BONUS', subtitle: 'Get ₹500 credits', icon: '🎁' },
  ];

  const data = items || defaultItems;

  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    const interval = setInterval(() => {
      // 1. Slide out left & Fade out
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -40,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (!isMounted.current) return;
        // 2. Change activeIndex (state change)
        setActiveIndex((prev) => (prev + 1) % data.length);
        // 3. Reset position to right side
        slideAnim.setValue(40);
        // 4. Slide in from right to center & Fade in
        Animated.parallel([
          Animated.spring(slideAnim, {
            toValue: 0,
            friction: 7,
            tension: 30,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 4000);

    return () => {
      isMounted.current = false;
      clearInterval(interval);
    };
  }, [data.length]);

  const currentItem = data[activeIndex];

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.banner,
          {
            transform: [{ translateX: slideAnim }],
            opacity: opacityAnim,
          },
        ]}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{currentItem.icon}</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{currentItem.title}</Text>
          <Text style={styles.subtitle}>{currentItem.subtitle}</Text>
        </View>
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={onCtaPress}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`Book now: ${currentItem.title} ${currentItem.subtitle}`}
        >
          <Text style={styles.ctaText}>Book Now</Text>
        </TouchableOpacity>
      </Animated.View>
      <View style={styles.dots}>
        {data.map((_, idx) => (
          <View
            key={idx}
            style={[styles.dot, activeIndex === idx && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6D28D9', // Primary Violet
    borderRadius: 20, // Card Radius 20
    padding: 16,
    // Soft glow shadow
    shadowColor: '#6D28D9',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 28,
  },
  content: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF', // White
    fontSize: 16,
    fontWeight: '800', // Heading 800
    marginBottom: 2,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 13,
    fontWeight: '500', // Body 500
  },
  ctaButton: {
    backgroundColor: '#F59E0B', // Accent Orange
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(109, 40, 217, 0.15)',
  },
  dotActive: {
    backgroundColor: '#6D28D9',
    width: 16,
  },
});
