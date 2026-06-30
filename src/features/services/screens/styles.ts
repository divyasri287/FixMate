import { StyleSheet } from 'react-native';
import { Colors } from '../../../constants/colors';

export default StyleSheet.create({
  // Common
  page: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingBottom: 30,
  },
  
  // Headers
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
  },

  // Back Header
  backHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  backButton: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  backIcon: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
  placeholder: {
    width: 40,
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchPlaceholder: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
  },

  // Search Header (with input)
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  searchInputIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: Colors.white,
    fontSize: 14,
  },

  // Search Tags
  searchTagsContainer: {
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  searchTag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginRight: 8,
    marginBottom: 8,
  },
  searchTagText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },

  // Categories Container
  categoriesContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryGridItem: {
    marginBottom: 8,
  },

  // Services Container
  servicesContainer: {
    paddingHorizontal: 16,
  },

  // Profile Card
  profileCard: {
    marginHorizontal: 16,
    marginVertical: 16,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: Colors.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    position: 'relative',
  },
  profileIcon: {
    fontSize: 48,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  profileSpecialization: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  profileDescription: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },

  // Header Image
  headerImage: {
    height: 200,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    margin: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  largeIcon: {
    fontSize: 80,
  },

  // Info Section
  infoSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  serviceName: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  serviceDescription: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },

  // Lists
  listContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  listIcon: {
    color: Colors.success,
    fontSize: 16,
    fontWeight: '700',
    marginRight: 10,
    marginTop: 2,
  },
  listText: {
    color: Colors.white,
    fontSize: 13,
    flex: 1,
  },

  // Duration Card
  durationCard: {
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  durationIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  durationText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },

  // Info Row (for experience, distance)
  infoRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  infoItem: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 4,
  },
  infoValue: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },

  // Tags Container (skills, languages)
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.accentSoft,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  tagText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },

  // Certificates Container
  certificatesContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 10,
  },
  certificateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  certificateIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  certificateText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },

  // Book Now Button
  bookNowButton: {
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 10,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  bookNowButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },

  // Error Container
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: Colors.white,
    fontSize: 16,
  },
});
