import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import AddressCard from '../../../components/cards/AddressCard';
import SectionHeader from '../../../components/common/SectionHeader';
import { ADDRESSES } from '../../../constants/mock/addresses';
import styles from './styles';

interface AddressSelectionScreenProps {
  onAddressSelect: (addressId: string, address: string) => void;
  onBackPress: () => void;
  onContinue: (addressId: string, address: string) => void;
}

export default function AddressSelectionScreen({
  onAddressSelect,
  onBackPress,
  onContinue,
}: AddressSelectionScreenProps) {
  const [selectedAddress, setSelectedAddress] = useState<string>(
    ADDRESSES.find((a) => a.isDefault)?.id || ADDRESSES[0].id
  );

  const handleSelectAddress = (addressId: string) => {
    setSelectedAddress(addressId);
    const address = ADDRESSES.find((a) => a.id === addressId);
    onAddressSelect(addressId, address?.fullAddress || '');
  };

  const handleContinue = () => {
    const address = ADDRESSES.find((a) => a.id === selectedAddress);
    if (address) {
      onContinue(selectedAddress, address.fullAddress);
    }
  };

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
          <Text style={styles.headerTitle}>Select Address</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Info */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>
            Choose where the service should be performed
          </Text>
        </View>

        {/* Saved Addresses */}
        <View style={styles.section}>
          <SectionHeader title="Saved Addresses" />
          <View style={styles.cardsContainer}>
            {ADDRESSES.map((address) => (
              <AddressCard
                key={address.id}
                type={address.type}
                title={address.title}
                fullAddress={address.fullAddress}
                landmark={address.landmark}
                isDefault={address.isDefault}
                icon={address.icon}
                selected={selectedAddress === address.id}
                onPress={() => handleSelectAddress(address.id)}
              />
            ))}
          </View>
        </View>

        {/* Add New Address */}
        <View style={styles.section}>
          <TouchableOpacity
            style={{
              backgroundColor: '#111D3A',
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.08)',
              borderRadius: 12,
              padding: 14,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            activeOpacity={0.7}
          >
            <Text style={{ color: '#6C63FF', fontSize: 14, fontWeight: '700' }}>
              ➕ Add New Address
            </Text>
          </TouchableOpacity>
        </View>

        {/* Map Placeholder */}
        <View style={styles.section}>
          <View style={{
            backgroundColor: '#1A2633',
            height: 200,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.08)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Text style={{ color: '#8899AA', fontSize: 14 }}>📍 Map View</Text>
            <Text style={{ color: '#5A6B7A', fontSize: 12, marginTop: 4 }}>
              (Placeholder)
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
