import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../../constants/colors';
import AuthButton from '../components/AuthButton';

export default function OtpScreen() {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(45);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value: string, index: number) => {
    const nextDigits = [...digits];
    nextDigits[index] = value.slice(-1);
    setDigits(nextDigits);
  };

  return (
    <View style={styles.page}>
      <View style={styles.panel}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>Enter the 6-digit code sent to your email or mobile.</Text>
        <View style={styles.otpRow}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={value => handleChange(value, index)}
            />
          ))}
        </View>
        <Text style={styles.timerText}>Resend code in 00:{timer.toString().padStart(2, '0')}</Text>
        <AuthButton label="Verify" onPress={() => {}} />
        <TouchableOpacity onPress={() => setTimer(45)}>
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
      </View>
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
  panel: {
    backgroundColor: Colors.surface,
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  title: {
    color: Colors.white,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 14,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  otpInput: {
    width: 46,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.surfaceSecondary,
    textAlign: 'center',
    color: Colors.white,
    fontSize: 22,
    fontWeight: '700',
  },
  timerText: {
    color: Colors.muted,
    marginBottom: 18,
  },
  resendText: {
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '600',
  },
});
