import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SplashScreenProps } from './types';
import { Colors } from '../../../constants/colors';

const { width, height } = Dimensions.get('window');

// ── Brand Logo: Shield + Wrench built from pure Views ─────────────────────────
function FixMateLogo() {
  return (
    <View style={logo.wrapper}>
      {/* Outer glow ring */}
      <View style={logo.glowRing} />

      {/* Shield body */}
      <View style={logo.shield}>
        {/* Shield top arch (simulated with border radius) */}
        <View style={logo.shieldTop} />
        {/* Shield bottom point */}
        <View style={logo.shieldBottom} />

        {/* Wrench handle (vertical bar) */}
        <View style={logo.wrenchHandle} />
        {/* Wrench head top */}
        <View style={logo.wrenchHeadTop} />
        {/* Wrench head bottom */}
        <View style={logo.wrenchHeadBottom} />
      </View>
    </View>
  );
}

// ── Background geometric decorations ──────────────────────────────────────────
function BackgroundDecor() {
  return (
    <>
      {/* Top-right large orb */}
      <View style={decor.orbTopRight} />
      {/* Bottom-left medium orb */}
      <View style={decor.orbBottomLeft} />
      {/* Centre-top small accent dot */}
      <View style={decor.accentDot} />
    </>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function SplashScreen({ onFinish }: SplashScreenProps) {
  // Animation values
  const screenOpacity = useRef(new Animated.Value(0)).current;
  const logoScale     = useRef(new Animated.Value(0.6)).current;
  const logoOpacity   = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(24)).current;
  const textOpacity   = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const exitOpacity   = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Step 1 — screen fade-in
    Animated.timing(screenOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Step 2 — logo scale + fade (after 150ms)
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          useNativeDriver: true,
          tension: 60,
          friction: 7,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }, 150);

    // Step 3 — brand name slide up
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(textTranslate, {
          toValue: 0,
          useNativeDriver: true,
          tension: 80,
          friction: 8,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
      ]).start();
    }, 450);

    // Step 4 — tagline fade-in
    setTimeout(() => {
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 750);

    // Step 5 — exit fade-out then call onFinish
    const exitTimer = setTimeout(() => {
      Animated.timing(exitOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => onFinish());
    }, 2400);

    return () => clearTimeout(exitTimer);
  }, [
    exitOpacity,
    logoOpacity,
    logoScale,
    onFinish,
    screenOpacity,
    taglineOpacity,
    textOpacity,
    textTranslate,
  ]);

  return (
    <Animated.View style={[styles.container, { opacity: exitOpacity }]}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <BackgroundDecor />

      <Animated.View style={[styles.inner, { opacity: screenOpacity }]}>
        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <FixMateLogo />
        </Animated.View>

        {/* Brand name */}
        <Animated.Text
          style={[
            styles.brandName,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslate }],
            },
          ]}
        >
          FixMate
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
          Smart Home Services
        </Animated.Text>

        {/* Loading dots */}
        <Animated.View style={[styles.dotsRow, { opacity: taglineOpacity }]}>
          <LoadingDots />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

// ── Animated loading dots ──────────────────────────────────────────────────────
function LoadingDots() {
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulse = (val: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(val, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(val, { toValue: 0.3, duration: 300, useNativeDriver: true }),
          Animated.delay(600),
        ]),
      );

    Animated.parallel([pulse(dot1, 0), pulse(dot2, 200), pulse(dot3, 400)]).start();
  }, [dot1, dot2, dot3]);

  return (
    <>
      <Animated.View style={[styles.dot, { opacity: dot1 }]} />
      <Animated.View style={[styles.dot, { opacity: dot2 }]} />
      <Animated.View style={[styles.dot, { opacity: dot3 }]} />
    </>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 32,
  },
  brandName: {
    fontSize: 42,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.textSecondary,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 48,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});

// ── Logo sub-styles ────────────────────────────────────────────────────────────
const logo = StyleSheet.create({
  wrapper: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primarySoft,
    borderWidth: 1,
    borderColor: `${Colors.secondary}40`,
  },
  shield: {
    width: 68,
    height: 72,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  shieldTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 36,
    backgroundColor: Colors.secondary,
    borderRadius: 10,
  },
  shieldBottom: {
    position: 'absolute',
    bottom: 0,
    width: 24,
    height: 24,
    backgroundColor: Colors.primary,
    transform: [{ rotate: '45deg' }],
    marginBottom: -12,
    alignSelf: 'center',
  },
  // Wrench handle (vertical bar)
  wrenchHandle: {
    position: 'absolute',
    width: 7,
    height: 38,
    borderRadius: 4,
    backgroundColor: Colors.white,
    transform: [{ rotate: '45deg' }],
  },
  // Wrench head top
  wrenchHeadTop: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 14,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.white,
    transform: [{ rotate: '45deg' }],
  },
  // Wrench head bottom
  wrenchHeadBottom: {
    position: 'absolute',
    bottom: 12,
    left: 14,
    width: 14,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.white,
    transform: [{ rotate: '45deg' }],
  },
});

// ── Background decorations ─────────────────────────────────────────────────────
const decor = StyleSheet.create({
  orbTopRight: {
    position: 'absolute',
    top: -height * 0.1,
    right: -width * 0.2,
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: width * 0.325,
    backgroundColor: `${Colors.primary}18`,
  },
  orbBottomLeft: {
    position: 'absolute',
    bottom: -height * 0.08,
    left: -width * 0.15,
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    backgroundColor: `${Colors.secondary}12`,
  },
  accentDot: {
    position: 'absolute',
    top: height * 0.18,
    left: width * 0.1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.accent,
    opacity: 0.6,
  },
});
