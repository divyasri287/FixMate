import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TouchableWithoutFeedback } from 'react-native';

interface EmergencyCardProps {
  onPress?: () => void;
}

export default function EmergencyCard({ onPress }: EmergencyCardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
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
      accessibilityLabel="24/7 Emergency Dispatch, Call Now for rapid help with urgent repairs"
    >
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <View style={styles.leftContent}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🚨 24/7 EMERGENCY</Text>
          </View>
          <Text style={styles.title}>Emergency Dispatch</Text>
          <Text style={styles.subtitle}>Get rapid help for urgent repairs</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={onPress}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Call emergency line now"
          >
            <Text style={styles.buttonText}>Call Now 📞</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.rightContent}>
          <Text style={styles.largeIcon}>🚨</Text>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EF4444', // Solid Red (No gradients)
    borderRadius: 20, // Card Radius 20
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // Glow shadow
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 4,
  },
  leftContent: {
    flex: 1,
  },
  rightContent: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  largeIcon: {
    fontSize: 54,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800', // Heading 800
    marginBottom: 4,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 13,
    fontWeight: '500', // Body 500
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '700',
  },
});
