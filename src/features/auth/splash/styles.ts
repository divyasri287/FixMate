/**
 * Splash screen styles are embedded directly in Screen.tsx via StyleSheet.create
 * to co-locate all animation and layout logic.
 *
 * This file is kept for backward compatibility with the existing index.ts export.
 */
import { StyleSheet } from 'react-native';
import { Colors } from '../../../constants/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
