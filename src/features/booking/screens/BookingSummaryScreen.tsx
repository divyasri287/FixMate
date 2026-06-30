import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
  Modal,
} from 'react-native';
import SummaryCard from '../../../components/cards/SummaryCard';
import SectionHeader from '../../../components/common/SectionHeader';
import ApplyCouponBottomSheet from './ApplyCouponBottomSheet';
import styles from './styles';

interface BookingSummaryScreenProps {
  serviceName: string;
  icon: string;
  technicianName: string;
  date: string;
  time: string;
  address: string;
  subtotal: number;
  platformFee: number;
  gst: number;
  appliedCoupon?: { code: string; discount: number };
  onRemoveCoupon: () => void;
  onApplyCoupon: (couponCode: string, discount: number) => void;
  onBackPress: () => void;
  onPaymentPress: () => void;
}

export default function BookingSummaryScreen({
  serviceName,
  icon,
  technicianName,
  date,
  time,
  address,
  subtotal,
  platformFee,
  gst,
  appliedCoupon,
  onRemoveCoupon,
  onApplyCoupon,
  onBackPress,
  onPaymentPress,
}: BookingSummaryScreenProps) {
  const [showCouponBottomSheet, setShowCouponBottomSheet] = useState(false);

  const discount = appliedCoupon?.discount || 0;
  const grandTotal = subtotal + platformFee + gst - discount;

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.backHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Booking Summary</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Service Details */}
        <View style={styles.section}>
          <SectionHeader title="Service Details" />
          <View style={styles.cardsContainer}>
            <SummaryCard label="Service" value={serviceName} icon={icon} />
            <SummaryCard label="Technician" value={technicianName} icon="👤" />
            <SummaryCard label="Date & Time" value={`${date}, ${time}`} icon="📅" />
            <SummaryCard label="Address" value={address} icon="📍" />
          </View>
        </View>

        {/* Price Breakdown */}
        <View style={styles.section}>
          <SectionHeader title="Price Breakdown" />
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>₹{subtotal}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Platform Fee</Text>
              <Text style={styles.summaryValue}>₹{platformFee}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>GST (18%)</Text>
              <Text style={styles.summaryValue}>₹{gst.toFixed(2)}</Text>
            </View>
            {appliedCoupon && (
              <View style={[styles.summaryRow, { borderBottomColor: '#22C55E33' }]}>
                <Text style={[styles.summaryLabel, { color: '#22C55E' }]}>
                  Discount ({appliedCoupon.code})
                </Text>
                <Text style={[styles.summaryValue, { color: '#22C55E' }]}>
                  -₹{appliedCoupon.discount.toFixed(2)}
                </Text>
              </View>
            )}
            <View style={[styles.summaryTotal, { borderBottomWidth: 0 }]}>
              <Text style={styles.summaryTotalLabel}>Grand Total</Text>
              <Text style={styles.summaryTotalValue}>₹{grandTotal.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Coupon */}
        <View style={styles.section}>
          <SectionHeader
            title={appliedCoupon ? 'Coupon Applied ✓' : 'Apply Coupon'}
            actionLabel={appliedCoupon ? 'Remove' : undefined}
            onActionPress={appliedCoupon ? onRemoveCoupon : undefined}
          />
          {!appliedCoupon ? (
            <TouchableOpacity
              style={{
                backgroundColor: '#111D3A',
                padding: 12,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.08)',
              }}
              onPress={() => setShowCouponBottomSheet(true)}
            >
              <Text style={{ color: '#6C63FF', fontSize: 13, fontWeight: '700' }}>
                🎟 Have a coupon code? Tap to apply
              </Text>
            </TouchableOpacity>
          ) : (
            <View
              style={{
                backgroundColor: '#0D3D1A',
                padding: 12,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#22C55E',
              }}
            >
              <Text style={{ color: '#22C55E', fontSize: 13, fontWeight: '700' }}>
                ✓ {appliedCoupon.code} applied
              </Text>
            </View>
          )}
        </View>

        {/* Terms */}
        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>
            By proceeding, you agree to our{' '}
            <Text style={styles.termsLink}>Terms & Conditions</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onPaymentPress}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Proceed to Payment</Text>
        </TouchableOpacity>
      </View>

      {/* Coupon Bottom Sheet */}
      <Modal
        visible={showCouponBottomSheet}
        transparent
        animationType="slide"
      >
        <ApplyCouponBottomSheet
          onCouponSelect={(code, discount) => {
            onApplyCoupon(code, discount);
            setShowCouponBottomSheet(false);
          }}
          onClose={() => setShowCouponBottomSheet(false)}
        />
      </Modal>
    </SafeAreaView>
  );
}
