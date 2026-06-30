import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TouchableWithoutFeedback } from 'react-native';

interface AICardProps {
  onPress?: () => void;
}

export default function AICard({ onPress }: AICardProps) {
  const cardScale = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  // Floating animation loop for the robot icon
  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => {
      animation.stop();
    };
  }, []);

  const handlePressIn = () => {
    Animated.spring(cardScale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 40,
      bounciness: 3,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(cardScale, {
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
      accessibilityLabel="AI Assistant. Describe your problem. AI will find the right professional"
    >
      <Animated.View style={[styles.cardContainer, { transform: [{ scale: cardScale }] }]}>
        {/* Sparkle Decorations */}
        <Text style={[styles.sparkle, styles.sparkleTopLeft]}>✨</Text>
        <Text style={[styles.sparkle, styles.sparkleBottomLeft]}>✨</Text>
        <Text style={[styles.sparkle, styles.sparkleTopRight]}>✨</Text>

        <View style={styles.cardContent}>
          {/* Floating Robot Icon */}
          <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
            <View style={styles.iconContainer}>
              <Text style={styles.aiIcon}>🤖</Text>
            </View>
          </Animated.View>

          <View style={styles.textContainer}>
            <Text style={styles.title}>AI Assistant</Text>
            <Text style={styles.subtitle}>Describe your problem</Text>
            <Text style={styles.hint}>AI will find the right professional</Text>
          </View>

          <View style={styles.arrowButton}>
            <Text style={styles.arrowText}>→</Text>
          </View>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#8B5CF6', // Secondary Purple for gradient look or solid violet
    borderRadius: 20, // Card Radius 20
    padding: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 4,
    position: 'relative',
  },
  sparkle: {
    position: 'absolute',
    fontSize: 16,
    opacity: 0.55,
  },
  sparkleTopLeft: {
    top: 14,
    left: 14,
  },
  sparkleBottomLeft: {
    bottom: 14,
    left: 14,
  },
  sparkleTopRight: {
    top: 18,
    right: 70,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  aiIcon: {
    fontSize: 34,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800', // Heading 800
    marginBottom: 2,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 13,
    fontWeight: '600', // Subheading 600
  },
  hint: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontWeight: '400', // Caption 400
    marginTop: 2,
  },
  arrowButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  arrowText: {
    color: '#8B5CF6',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
