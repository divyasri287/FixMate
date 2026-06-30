import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  Animated,
  View,
} from 'react-native';
import { useTheme } from '../../../theme';

interface AuthButtonProps {
  label: string;
  onPress: () => void;
  /** primary = solid violet CTA  |  secondary = white outlined (Google)  |  ghost = transparent */
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  style?: ViewStyle;
}

export default function AuthButton({
  label,
  onPress,
  variant = 'primary',
  disabled,
  style,
}: AuthButtonProps) {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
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

  // ── visual config per variant ──────────────────────────────────
  const containerStyle: ViewStyle = (() => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: theme.colors.primary,
          shadowColor: theme.colors.primary,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.32,
          shadowRadius: 16,
          elevation: 8,
        };
      case 'secondary':
        return {
          backgroundColor: theme.colors.white,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 2,
        };
      case 'ghost':
        return { backgroundColor: 'transparent' };
    }
  })();

  const labelColor = (() => {
    switch (variant) {
      case 'primary':   return theme.colors.white;
      case 'secondary': return theme.colors.text;
      case 'ghost':     return theme.colors.primary;
    }
  })();

  // Google button: show a coloured G prefix when label contains "Google"
  const isGoogle = label.toLowerCase().includes('google');

  return (
    <Animated.View style={[{ transform: [{ scale }] }, styles.animWrapper]}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={[styles.button, containerStyle, disabled && styles.disabled, style]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
      >
        {isGoogle && (
          <View style={styles.googleIconWrapper}>
            {/* Google G rendered with coloured text segments */}
            <Text style={styles.googleG}>G</Text>
          </View>
        )}
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  animWrapper: {
    marginBottom: 12,
  },
  button: {
    height: 54,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  disabled: {
    opacity: 0.48,
  },
  googleIconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(66,133,244,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  googleG: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4285F4',
    lineHeight: 16,
  },
});
