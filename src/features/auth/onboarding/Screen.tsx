import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { OnboardingScreenProps } from './types';
import { Colors } from '../../../constants/colors';

const { width, height } = Dimensions.get('window');

// ── Onboarding data ────────────────────────────────────────────────────────────
interface OnboardingPage {
  id: number;
  title: string;
  subtitle: string;
  accentColor: string;
  illustration: React.FC;
}

const PAGES: OnboardingPage[] = [
  {
    id: 1,
    title: 'Fast, Trusted\nHome Services',
    subtitle: 'Book verified professionals in minutes. Quality guaranteed on every job.',
    accentColor: Colors.primary,
    illustration: IllustrationOne,
  },
  {
    id: 2,
    title: 'AI Powered\nAssistance',
    subtitle: 'Describe your problem and receive instant service recommendations from our AI.',
    accentColor: Colors.secondary,
    illustration: IllustrationTwo,
  },
  {
    id: 3,
    title: 'Track Every\nBooking',
    subtitle: 'Live technician tracking, secure payments and premium 24/7 support.',
    accentColor: Colors.accent,
    illustration: IllustrationThree,
  },
];

// ── Illustration 1 — House with tools (services) ──────────────────────────────
function IllustrationOne() {
  return (
    <View style={illus.canvas}>
      {/* Background circle */}
      <View style={[illus.bgCircle, { backgroundColor: `${Colors.primary}18` }]} />

      {/* House base */}
      <View style={illus.houseBase}>
        {/* Door */}
        <View style={illus.houseDoor} />
        {/* Window left */}
        <View style={illus.houseWindowLeft} />
        {/* Window right */}
        <View style={illus.houseWindowRight} />
      </View>

      {/* Roof */}
      <View style={illus.roofWrapper}>
        <View style={illus.roofLeft} />
        <View style={illus.roofRight} />
      </View>

      {/* Floating wrench */}
      <View style={[illus.floatCard, illus.floatTopRight, { backgroundColor: `${Colors.primary}22`, borderColor: `${Colors.primary}40` }]}>
        <View style={illus.wrenchHandle} />
        <View style={illus.wrenchHead} />
      </View>

      {/* Floating checkmark badge */}
      <View style={[illus.floatCard, illus.floatBottomLeft, { backgroundColor: `${Colors.success}18`, borderColor: `${Colors.success}40` }]}>
        <View style={illus.checkmark} />
      </View>

      {/* Star rating row */}
      <View style={[illus.ratingBadge, { backgroundColor: Colors.surface }]}>
        {[1, 2, 3, 4, 5].map(i => (
          <View key={i} style={[illus.star, { backgroundColor: Colors.accent }]} />
        ))}
      </View>
    </View>
  );
}

// ── Illustration 2 — AI chat / brain concept ──────────────────────────────────
function IllustrationTwo() {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ]),
    ).start();
  }, [pulseAnim]);

  return (
    <View style={illus.canvas}>
      <View style={[illus.bgCircle, { backgroundColor: `${Colors.secondary}18` }]} />

      {/* Central brain orb */}
      <Animated.View style={[illus.aiOrb, { transform: [{ scale: pulseAnim }], backgroundColor: `${Colors.secondary}28`, borderColor: `${Colors.secondary}50` }]}>
        {/* Inner orb */}
        <View style={[illus.aiOrbInner, { backgroundColor: `${Colors.secondary}40` }]}>
          {/* AI grid lines */}
          <View style={illus.aiGridH} />
          <View style={illus.aiGridV} />
          <View style={illus.aiDot} />
        </View>
      </Animated.View>

      {/* Chat bubble top-left */}
      <View style={[illus.chatBubble, illus.chatLeft, { backgroundColor: Colors.surface, borderColor: `${Colors.secondary}30` }]}>
        <View style={[illus.chatLine, { width: 48 }]} />
        <View style={[illus.chatLine, { width: 32 }]} />
      </View>

      {/* Chat bubble bottom-right */}
      <View style={[illus.chatBubble, illus.chatRight, { backgroundColor: `${Colors.secondary}18`, borderColor: `${Colors.secondary}40` }]}>
        <View style={[illus.chatLine, { width: 40, backgroundColor: Colors.secondary }]} />
        <View style={[illus.chatLine, { width: 24, backgroundColor: Colors.secondary }]} />
      </View>

      {/* Floating dots (neural network nodes) */}
      {[
        { top: 40, left: 30 },
        { top: 60, right: 28 },
        { bottom: 50, left: 40 },
        { bottom: 40, right: 35 },
      ].map((pos, i) => (
        <View
          key={i}
          style={[
            illus.neuralDot,
            pos,
            { backgroundColor: Colors.secondary, opacity: 0.5 + i * 0.1 },
          ]}
        />
      ))}
    </View>
  );
}

// ── Illustration 3 — Tracking / location map concept ─────────────────────────
function IllustrationThree() {
  const pinBounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pinBounce, { toValue: -8, duration: 600, useNativeDriver: true }),
        Animated.timing(pinBounce, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
    ).start();
  }, [pinBounce]);

  return (
    <View style={illus.canvas}>
      <View style={[illus.bgCircle, { backgroundColor: `${Colors.accent}14` }]} />

      {/* Map card */}
      <View style={[illus.mapCard, { backgroundColor: Colors.surface, borderColor: `${Colors.accent}30` }]}>
        {/* Map grid lines */}
        <View style={illus.mapGridH1} />
        <View style={illus.mapGridH2} />
        <View style={illus.mapGridV1} />
        <View style={illus.mapGridV2} />
        {/* Route line */}
        <View style={illus.mapRoute} />
        {/* Start dot */}
        <View style={[illus.mapStartDot, { backgroundColor: Colors.success }]} />
        {/* End dot */}
        <View style={[illus.mapEndDot, { backgroundColor: Colors.primary }]} />
      </View>

      {/* Animated location pin */}
      <Animated.View style={[illus.locationPin, { transform: [{ translateY: pinBounce }] }]}>
        <View style={[illus.pinHead, { backgroundColor: Colors.accent }]}>
          <View style={illus.pinInner} />
        </View>
        <View style={[illus.pinTail, { borderTopColor: Colors.accent }]} />
      </Animated.View>

      {/* Live badge */}
      <View style={[illus.liveBadge, { backgroundColor: Colors.surface, borderColor: `${Colors.success}50` }]}>
        <View style={[illus.liveDot, { backgroundColor: Colors.success }]} />
        <Text style={[illus.liveText, { color: Colors.success }]}>LIVE</Text>
      </View>

      {/* ETA chip */}
      <View style={[illus.etaChip, { backgroundColor: `${Colors.accent}20`, borderColor: `${Colors.accent}40` }]}>
        <Text style={[illus.etaText, { color: Colors.accent }]}>ETA 12 min</Text>
      </View>
    </View>
  );
}

// ── Main Onboarding Screen ─────────────────────────────────────────────────────
export default function OnboardingScreen({ onFinish, onSkip }: OnboardingScreenProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const isLast = pageIndex === PAGES.length - 1;

  // Animation refs
  const fadeAnim    = useRef(new Animated.Value(1)).current;
  const slideAnim   = useRef(new Animated.Value(0)).current;
  const scaleAnim   = useRef(new Animated.Value(1)).current;
  const btnScale    = useRef(new Animated.Value(1)).current;
  const skipOpacity = useRef(new Animated.Value(1)).current;

  const currentPage = PAGES[pageIndex];
  const IllustrationComponent = currentPage.illustration;

  // Animate page transition
  const goToPage = (nextIndex: number) => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 160, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: -20, duration: 160, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 0.96, duration: 160, useNativeDriver: true }),
    ]).start(() => {
      setPageIndex(nextIndex);
      slideAnim.setValue(30);
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 80, friction: 9 }),
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }),
      ]).start();
    });
  };

  const handleNext = () => {
    if (isLast) {
      onFinish();
      return;
    }
    goToPage(pageIndex + 1);
  };

  const handleBtnPressIn = () => {
    Animated.spring(btnScale, { toValue: 0.96, useNativeDriver: true, speed: 50, bounciness: 4 }).start();
  };

  const handleBtnPressOut = () => {
    Animated.spring(btnScale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6 }).start();
  };

  // Fade out Skip on last page
  useEffect(() => {
    Animated.timing(skipOpacity, {
      toValue: isLast ? 0 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [isLast, skipOpacity]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Background ambient orbs */}
      <View style={[styles.orbA, { backgroundColor: `${currentPage.accentColor}14` }]} />
      <View style={[styles.orbB, { backgroundColor: `${Colors.secondary}0E` }]} />

      {/* Top bar — Skip */}
      <View style={styles.topBar}>
        <Animated.View style={{ opacity: skipOpacity }}>
          <TouchableOpacity onPress={onSkip} activeOpacity={0.7} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Page counter */}
        <Text style={styles.pageCounter}>
          {pageIndex + 1}/{PAGES.length}
        </Text>
      </View>

      {/* Illustration area */}
      <Animated.View
        style={[
          styles.illustrationArea,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        <IllustrationComponent />
      </Animated.View>

      {/* Content card */}
      <View style={styles.contentCard}>
        {/* Accent bar */}
        <View style={[styles.accentBar, { backgroundColor: currentPage.accentColor }]} />

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={styles.title}>{currentPage.title}</Text>
          <Text style={styles.subtitle}>{currentPage.subtitle}</Text>
        </Animated.View>

        {/* Pagination dots */}
        <View style={styles.dotsRow}>
          {PAGES.map((_, i) => (
            <PaginationDot
              key={i}
              isActive={i === pageIndex}
              accentColor={currentPage.accentColor}
            />
          ))}
        </View>

        {/* CTA button */}
        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <TouchableOpacity
            style={[styles.ctaButton, { backgroundColor: currentPage.accentColor }]}
            onPress={handleNext}
            onPressIn={handleBtnPressIn}
            onPressOut={handleBtnPressOut}
            activeOpacity={0.9}
          >
            <Text style={styles.ctaText}>
              {isLast ? 'Get Started' : 'Continue'}
            </Text>
            {/* Arrow icon */}
            <View style={styles.arrowWrapper}>
              <View style={styles.arrowLine} />
              <View style={styles.arrowHead} />
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Secondary link on last page */}
        {isLast && (
          <TouchableOpacity onPress={onSkip} activeOpacity={0.7} style={styles.loginLink}>
            <Text style={styles.loginLinkText}>Already have an account? </Text>
            <Text style={[styles.loginLinkText, { color: Colors.primary, fontWeight: '700' }]}>
              Log in
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// ── Animated Pagination Dot ────────────────────────────────────────────────────
interface DotProps {
  isActive: boolean;
  accentColor: string;
}

function PaginationDot({ isActive, accentColor }: DotProps) {
  const widthAnim  = useRef(new Animated.Value(isActive ? 28 : 8)).current;
  const opacAnim   = useRef(new Animated.Value(isActive ? 1 : 0.3)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(widthAnim, {
        toValue: isActive ? 28 : 8,
        useNativeDriver: false,
        tension: 80,
        friction: 8,
      }),
      Animated.timing(opacAnim, {
        toValue: isActive ? 1 : 0.3,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isActive, opacAnim, widthAnim]);

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          width: widthAnim,
          backgroundColor: accentColor,
          opacity: opacAnim,
        },
      ]}
    />
  );
}

// ── Main Styles ────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  orbA: {
    position: 'absolute',
    top: -height * 0.05,
    right: -width * 0.2,
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: width * 0.325,
  },
  orbB: {
    position: 'absolute',
    bottom: height * 0.3,
    left: -width * 0.25,
    width: width * 0.55,
    height: width * 0.55,
    borderRadius: width * 0.275,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 52,
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  skipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  skipText: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  pageCounter: {
    color: Colors.muted,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  illustrationArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  contentCard: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 28,
    paddingHorizontal: 28,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 16,
  },
  accentBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.textDark,
    lineHeight: 38,
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.muted,
    lineHeight: 23,
    marginBottom: 28,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 24,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  ctaButton: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  arrowWrapper: {
    marginLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowLine: {
    width: 14,
    height: 2,
    backgroundColor: Colors.white,
    borderRadius: 1,
  },
  arrowHead: {
    width: 7,
    height: 7,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: Colors.white,
    transform: [{ rotate: '45deg' }],
    marginLeft: -4,
  },
  loginLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  loginLinkText: {
    fontSize: 14,
    color: Colors.muted,
    fontWeight: '500',
  },
});

// ── Illustration shared sub-styles ────────────────────────────────────────────
const illus = StyleSheet.create({
  canvas: {
    width: width * 0.78,
    height: width * 0.72,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bgCircle: {
    position: 'absolute',
    width: width * 0.62,
    height: width * 0.62,
    borderRadius: width * 0.31,
  },

  // House
  houseBase: {
    width: 130,
    height: 90,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: `${Colors.primary}20`,
  },
  houseDoor: {
    position: 'absolute',
    bottom: 0,
    width: 28,
    height: 42,
    backgroundColor: `${Colors.primary}30`,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderWidth: 1,
    borderColor: `${Colors.primary}50`,
  },
  houseWindowLeft: {
    position: 'absolute',
    top: 16,
    left: 18,
    width: 24,
    height: 24,
    backgroundColor: `${Colors.accent}25`,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: `${Colors.accent}50`,
  },
  houseWindowRight: {
    position: 'absolute',
    top: 16,
    right: 18,
    width: 24,
    height: 24,
    backgroundColor: `${Colors.accent}25`,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: `${Colors.accent}50`,
  },
  roofWrapper: {
    position: 'absolute',
    top: height * 0.09,
    flexDirection: 'row',
  },
  roofLeft: {
    width: 0,
    height: 0,
    borderRightWidth: 65,
    borderBottomWidth: 44,
    borderRightColor: 'transparent',
    borderBottomColor: Colors.primary,
  },
  roofRight: {
    width: 0,
    height: 0,
    borderLeftWidth: 65,
    borderBottomWidth: 44,
    borderLeftColor: 'transparent',
    borderBottomColor: Colors.primary,
  },

  // Floating cards around illustration
  floatCard: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatTopRight: { top: 16, right: 8 },
  floatBottomLeft: { bottom: 24, left: 8 },

  // Wrench inside float card
  wrenchHandle: {
    width: 5,
    height: 20,
    backgroundColor: Colors.primary,
    borderRadius: 3,
    transform: [{ rotate: '30deg' }],
  },
  wrenchHead: {
    position: 'absolute',
    top: 8,
    width: 14,
    height: 5,
    backgroundColor: Colors.primary,
    borderRadius: 3,
    transform: [{ rotate: '30deg' }],
  },

  // Checkmark
  checkmark: {
    width: 16,
    height: 9,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: Colors.success,
    transform: [{ rotate: '-45deg' }],
    marginTop: -4,
  },

  // Rating badge
  ratingBadge: {
    position: 'absolute',
    bottom: 12,
    right: 8,
    flexDirection: 'row',
    gap: 3,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  star: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  // AI illustration
  aiOrb: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiOrbInner: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  aiGridH: {
    position: 'absolute',
    width: 90,
    height: 1,
    backgroundColor: `${Colors.secondary}50`,
  },
  aiGridV: {
    position: 'absolute',
    width: 1,
    height: 90,
    backgroundColor: `${Colors.secondary}50`,
  },
  aiDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.secondary,
  },
  chatBubble: {
    position: 'absolute',
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    gap: 5,
  },
  chatLeft: { top: 28, left: 4, borderBottomLeftRadius: 2 },
  chatRight: { bottom: 24, right: 4, borderBottomRightRadius: 2 },
  chatLine: {
    height: 5,
    borderRadius: 3,
    backgroundColor: `${Colors.secondary}40`,
  },
  neuralDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  // Map / tracking illustration
  mapCard: {
    width: 170,
    height: 120,
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 6,
  },
  mapGridH1: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: `${Colors.borderLight}60`,
  },
  mapGridH2: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: `${Colors.borderLight}60`,
  },
  mapGridV1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 56,
    width: 1,
    backgroundColor: `${Colors.borderLight}60`,
  },
  mapGridV2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 112,
    width: 1,
    backgroundColor: `${Colors.borderLight}60`,
  },
  mapRoute: {
    position: 'absolute',
    top: 40,
    left: 30,
    width: 100,
    height: 42,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  mapStartDot: {
    position: 'absolute',
    top: 35,
    left: 26,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  mapEndDot: {
    position: 'absolute',
    bottom: 34,
    right: 26,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  locationPin: {
    position: 'absolute',
    top: 12,
    right: 24,
    alignItems: 'center',
  },
  pinHead: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  pinInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.white,
  },
  pinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
  liveBadge: {
    position: 'absolute',
    bottom: 16,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    gap: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  etaChip: {
    position: 'absolute',
    top: 12,
    left: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  etaText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
