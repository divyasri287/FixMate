import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (text: string) => void;
  onVoicePress?: () => void;
}

export default function SearchBar({
  placeholder = 'Search for a service...',
  onSearch,
  onVoicePress,
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const containerScale = useRef(new Animated.Value(1)).current;
  const micScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(containerScale, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 40,
      bounciness: 3,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(containerScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  const handleMicPressIn = () => {
    Animated.spring(micScale, {
      toValue: 0.85,
      useNativeDriver: true,
    }).start();
  };

  const handleMicPressOut = () => {
    Animated.spring(micScale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="search"
      accessibilityLabel="Search services input bar"
    >
      <Animated.View
        style={[
          styles.container,
          {
            transform: [{ scale: containerScale }],
            borderColor: isFocused ? 'rgba(109, 40, 217, 0.3)' : 'rgba(109, 40, 217, 0.08)',
            borderWidth: 1.5,
            backgroundColor: isFocused ? '#FFFFFF' : 'rgba(255, 255, 255, 0.85)',
          },
        ]}
      >
        {/* Search icon */}
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#64748B"
          onChangeText={onSearch}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          accessibilityRole="search"
          accessibilityLabel="Search for services"
        />

        {/* Voice icon */}
        {onVoicePress && (
          <Animated.View style={{ transform: [{ scale: micScale }] }}>
            <TouchableOpacity
              onPress={onVoicePress}
              onPressIn={handleMicPressIn}
              onPressOut={handleMicPressOut}
              activeOpacity={0.8}
              style={styles.micButton}
              accessibilityRole="button"
              accessibilityLabel="Voice search"
            >
              <Text style={styles.micIcon}>🎙️</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingHorizontal: 16,
    height: 54,
    marginBottom: 20,
    shadowColor: '#6D28D9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500', // Body 500
    color: '#0F172A',
    paddingVertical: 0,
  },
  micButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(109, 40, 217, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  micIcon: {
    fontSize: 15,
  },
});
