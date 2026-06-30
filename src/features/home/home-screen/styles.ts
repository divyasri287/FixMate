import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Design System Background
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 110, // Padding for floating bottom tab
  },
  
  // Header Styles
  header: {
    paddingTop: 16,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(109, 40, 217, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(109, 40, 217, 0.15)',
  },
  avatarText: {
    fontSize: 22,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    color: '#64748B', // Caption/Muted
    fontSize: 12,
    fontWeight: '500', // Body 500
    marginBottom: 2,
  },
  greetingName: {
    color: '#0F172A', // Dark Heading
    fontSize: 18,
    fontWeight: '800', // Heading 800
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(109, 40, 217, 0.06)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  locationIcon: {
    fontSize: 10,
  },
  location: {
    color: '#6D28D9', // Primary accent text
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 3,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  weatherChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderColor: '#FEF3C7',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  weatherIcon: {
    fontSize: 10,
  },
  weatherText: {
    color: '#D97706', // Yellow/Amber
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 3,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    // Very soft shadow
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  iconButtonText: {
    fontSize: 16,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },

  // Layout Section Styles
  section: {
    marginBottom: 24,
  },
  horizontalScroll: {
    paddingVertical: 6,
    paddingRight: 16,
  },

  // Popular Service Card Styles
  popCard: {
    width: 170,
    backgroundColor: '#FFFFFF', // Surface
    borderRadius: 20, // Card Radius 20
    padding: 14,
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    // Soft shadow
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  popIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(109, 40, 217, 0.08)', // PrimarySoft
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  popIcon: {
    fontSize: 26,
  },
  popTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800', // Heading 800
    marginBottom: 4,
  },
  popDesc: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500', // Body 500
    marginBottom: 12,
  },
  popFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  popPrice: {
    color: '#6D28D9', // Primary
    fontSize: 13,
    fontWeight: '700',
  },
  popRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  popRatingText: {
    color: '#0F172A',
    fontSize: 11,
    fontWeight: '700',
  },
  popBookingsText: {
    color: '#94A3B8',
    fontSize: 10,
  },
  popArrow: {
    fontSize: 14,
    color: '#6D28D9',
  },

  // Recent Booking Card Styles
  bookingCard: {
    width: 270,
    backgroundColor: '#FFFFFF',
    borderRadius: 20, // Card Radius 20
    padding: 16,
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  techRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  techIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  techIcon: {
    fontSize: 16,
  },
  techName: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },
  techRole: {
    color: '#64748B',
    fontSize: 11,
  },
  bookingTime: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500', // Body 500
    marginBottom: 12,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bookingStar: {
    fontSize: 12,
  },
  bookingRatingText: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
  bookingButton: {
    backgroundColor: '#6D28D9', // Primary
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  bookingButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  // Recommended Services Card Styles
  recCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20, // Card Radius 20
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  recIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(109, 40, 217, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  recIcon: {
    fontSize: 28,
  },
  recContent: {
    flex: 1,
  },
  recTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800', // Heading 800
    marginBottom: 2,
  },
  recDesc: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500', // Body 500
    marginBottom: 6,
  },
  recMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  recStar: {
    fontSize: 12,
  },
  recRatingText: {
    color: '#0F172A',
    fontSize: 11,
    fontWeight: '700',
  },
  recPrice: {
    color: '#6D28D9',
    fontSize: 13,
    fontWeight: '700',
  },
  recBookBtn: {
    backgroundColor: '#6D28D9',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  recBookBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  // Reminders Styles
  reminderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20, // Card Radius 20
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B', // Secondary
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  reminderIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  reminderContent: {
    flex: 1,
  },
  reminderTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  reminderDescription: {
    color: '#64748B',
    fontSize: 12,
  },

  // Referral Styles
  referralCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20, // Card Radius 20
    padding: 16,
    marginBottom: 24,
    borderWidth: 1.5,
    borderColor: '#6D28D9', // Primary
    shadowColor: '#6D28D9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  referralTitle: {
    color: '#6D28D9',
    fontSize: 15,
    fontWeight: '800', // Heading 800
    marginBottom: 6,
  },
  referralSubtitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '600', // Subheading 600
    marginBottom: 12,
  },
  referralButton: {
    backgroundColor: '#6D28D9',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  referralButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
