import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppDispatch } from '../../../store/hooks';
import { signIn } from '../../../store/slices/authSlice';
import AuthButton from '../components/AuthButton';
import AuthInput from '../components/AuthInput';
import AuthLink from '../components/AuthLink';
import AuthSection from '../components/AuthSection';
import { Colors } from '../../../constants/colors';
import { Strings } from '../../../constants/strings';
import { LoginScreenProps } from './types';

export default function LoginScreen({ onSignUpPress, onForgotPasswordPress, onGuestPress }: LoginScreenProps) {
  const dispatch = useAppDispatch();
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!emailOrMobile.trim()) {
      return 'Email or mobile is required.';
    }
    if (!password.trim()) {
      return 'Password is required.';
    }
    return '';
  };

  const handleLogin = () => {
    const validationMessage = validate();
    if (validationMessage) {
      setErrorMessage(validationMessage);
      return;
    }

    setErrorMessage('');
    setLoading(true);
    setTimeout(() => {
      dispatch(signIn({ userId: 'mock-user', token: 'mock-token' }));
      setLoading(false);
    }, 1100);
  };

  return (
    <View style={styles.page}>
      <View style={styles.hero}>
        <Text style={styles.welcome}>{Strings.welcomeBack}</Text>
        <Text style={styles.subtitle}>{Strings.signInSubtitle}</Text>
      </View>
      <AuthSection title="Welcome back" subtitle="Log in to continue using FixMate." >
        <AuthInput
          label="Email or mobile"
          value={emailOrMobile}
          onChangeText={setEmailOrMobile}
          placeholder="Enter your email or mobile"
        />
        <AuthInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
        />
        <View style={styles.controlRow}>
          <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
            <Text style={styles.linkText}>{showPassword ? 'Hide password' : 'Show password'}</Text>
          </TouchableOpacity>
          <AuthLink label="Forgot Password?" onPress={onForgotPasswordPress} />
        </View>
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        <AuthButton label={loading ? 'Signing in...' : 'Login'} onPress={handleLogin} disabled={loading} />
        <TouchableOpacity style={styles.rememberRow} onPress={() => setRememberMe(prev => !prev)}>
          <View style={[styles.checkbox, rememberMe && styles.checkboxActive]} />
          <Text style={styles.rememberText}>Remember me</Text>
        </TouchableOpacity>
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerLabel}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>
        <AuthButton label="Continue with Google" onPress={() => {}} variant="secondary" />
        <AuthButton label="Continue as Guest" onPress={onGuestPress} variant="ghost" />
        <View style={styles.signupRow}>
          <Text style={styles.footerText}>Don’t have an account?</Text>
          <AuthLink label="Sign up" onPress={onSignUpPress} />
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
  hero: {
    marginBottom: 20,
  },
  welcome: {
    color: Colors.white,
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 10,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  linkText: {
    color: Colors.primary,
    fontWeight: '600',
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 10,
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
  },
  rememberText: {
    color: Colors.textSecondary,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerLabel: {
    marginHorizontal: 12,
    color: Colors.muted,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  footerText: {
    color: Colors.textSecondary,
    marginRight: 6,
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  errorText: {
    color: Colors.error,
    marginBottom: 12,
    fontWeight: '600',
  },
});
