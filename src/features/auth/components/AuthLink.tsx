import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../theme';

interface AuthLinkProps {
  label: string;
  onPress: () => void;
}

export default function AuthLink({ label, onPress }: AuthLinkProps) {
  const theme = useTheme();

  return (
    <TouchableOpacity onPress={onPress} style={styles.linkContainer} activeOpacity={0.7}>
      <Text style={[styles.linkText, { color: theme.colors.primary }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  linkContainer: {
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
