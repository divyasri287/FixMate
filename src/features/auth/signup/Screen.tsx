import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AuthButton from '../components/AuthButton';
import AuthInput from '../components/AuthInput';
import AuthLink from '../components/AuthLink';
import AuthSection from '../components/AuthSection';
import { Colors } from '../../../constants/colors';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <View style={styles.page}>
      <AuthSection title="Create account" subtitle="Sign up to book premium home services.">
        <AuthInput label="Full name" value={name} onChangeText={setName} placeholder="Enter your full name" />
        <AuthInput label="Email address" value={email} onChangeText={setEmail} placeholder="Enter your email" />
        <AuthInput label="Mobile number" value={mobile} onChangeText={setMobile} placeholder="Enter your mobile number" keyboardType="phone-pad" />
        <AuthInput label="Password" value={password} onChangeText={setPassword} placeholder="Enter a password" secureTextEntry />
        <AuthInput label="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Repeat your password" secureTextEntry />
        <View style={styles.termsRow}>
          <Text style={styles.termsText}>By signing up you agree to our Terms & Conditions.</Text>
        </View>
        <AuthButton label="Sign up" onPress={() => {}} />
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <AuthLink label="Login" onPress={() => {}} />
        </View>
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
  termsRow: {
    marginBottom: 16,
  },
  termsText: {
    color: Colors.muted,
    lineHeight: 20,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  footerText: {
    color: Colors.textSecondary,
    marginRight: 6,
  },
});
