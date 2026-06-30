import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AuthButton from '../components/AuthButton';
import AuthInput from '../components/AuthInput';
import AuthSection from '../components/AuthSection';
import { Colors } from '../../../constants/colors';

export default function ForgotPasswordScreen() {
  const [emailOrMobile, setEmailOrMobile] = useState('');

  return (
    <View style={styles.page}>
      <AuthSection title="Reset password" subtitle="Send OTP to recover your account.">
        <AuthInput label="Email or mobile" value={emailOrMobile} onChangeText={setEmailOrMobile} placeholder="Enter email or mobile" />
        <AuthButton label="Send OTP" onPress={() => {}} />
      </AuthSection>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
    justifyContent: 'center',
  },
});
