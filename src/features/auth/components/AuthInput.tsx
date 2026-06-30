import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../../theme';

interface AuthInputProps extends TextInputProps {
  label: string;
  error?: string;
  /** Optional element rendered on the right side of the input (e.g. show/hide password toggle) */
  rightElement?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export default function AuthInput({
  label,
  error,
  style,
  rightElement,
  containerStyle,
  onFocus,
  onBlur,
  ...rest
}: AuthInputProps) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  // Border transitions between muted and primary on focus
  const borderColor = isFocused ? theme.colors.primary : theme.colors.border;
  const labelColor  = isFocused ? theme.colors.primary : theme.colors.muted;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {/* Floating label */}
      <Text style={[styles.label, { color: labelColor }]}>{label}</Text>

      {/* Input row */}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.surfaceSecondary,
            borderColor,
            borderWidth: isFocused ? 1.5 : 1,
          },
        ]}
      >
        <TextInput
          placeholderTextColor={theme.colors.muted}
          style={[styles.input, { color: theme.colors.text }, style]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
        {/* Right slot — used by password-toggle, icons, etc. */}
        {rightElement ? <View style={styles.rightSlot}>{rightElement}</View> : null}
      </View>

      {/* Inline error */}
      {error ? (
        <Text style={[styles.errorText, { color: theme.colors.error }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    letterSpacing: 0.1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 52,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 14,
  },
  rightSlot: {
    paddingLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 5,
  },
});
