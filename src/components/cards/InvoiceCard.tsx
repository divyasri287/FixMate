import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface InvoiceCardProps {
  invoiceNumber: string;
  date: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  total: number;
  onDownload: () => void;
}

export default function InvoiceCard({
  invoiceNumber,
  date,
  status,
  total,
  onDownload,
}: InvoiceCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return Colors.success;
      case 'cancelled':
        return Colors.error;
      default:
        return Colors.warning;
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.info}>
          <Text style={styles.invoiceNumber}>{invoiceNumber}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor() + '22' },
          ]}
        >
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {getStatusLabel()}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.total}>₹{total}</Text>
        <TouchableOpacity
          style={styles.downloadButton}
          onPress={onDownload}
          activeOpacity={0.8}
        >
          <Text style={styles.downloadIcon}>⬇</Text>
          <Text style={styles.downloadText}>Download</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  info: {
    flex: 1,
  },
  invoiceNumber: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  total: {
    color: Colors.accent,
    fontSize: 16,
    fontWeight: '800',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.accent,
    borderRadius: 8,
    gap: 6,
  },
  downloadIcon: {
    color: Colors.white,
    fontSize: 12,
  },
  downloadText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
});
