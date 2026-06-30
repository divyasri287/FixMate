import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../features/home/home-screen';

const tabs = ['Home', 'Services', 'Bookings', 'Profile'] as const;
type TabKey = typeof tabs[number];

function PlaceholderScreen({ label }: { label: string }) {
  return (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderText}>{label}</Text>
    </View>
  );
}

function getTabIcon(tab: TabKey, isActive: boolean): string {
  // Use text representations that force monochrome colorable presentation using selector \uFE0E
  switch (tab) {
    case 'Home':
      return '⌂';
    case 'Services':
      return '⚙︎';
    case 'Bookings':
      return '☰';
    case 'Profile':
      return '👤';
  }
}

interface TabButtonProps {
  tab: TabKey;
  isActive: boolean;
  onPress: () => void;
}

const TabButton = React.memo(({ tab, isActive, onPress }: TabButtonProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isActive ? 1.05 : 1,
      useNativeDriver: true,
      friction: 6,
      tension: 40,
    }).start();
  }, [isActive]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: isActive ? 1.05 : 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      style={styles.tabButtonContainer}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={`${tab} tab`}
    >
      <Animated.View
        style={[
          isActive ? styles.activeCapsule : styles.inactiveTab,
          { transform: [{ scale }] },
        ]}
      >
        <Text style={isActive ? styles.activeIcon : styles.inactiveIcon}>
          {getTabIcon(tab, isActive)}
        </Text>
        {isActive && <Text style={styles.activeText}>{tab}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
});

function BottomTabNavigator() {
  const [activeTab, setActiveTab] = useState<TabKey>('Home');
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        {activeTab === 'Home' ? (
          <HomeScreen />
        ) : (
          <PlaceholderScreen label={activeTab} />
        )}
      </View>
      <View
        style={[
          styles.tabBar,
          {
            bottom: Math.max(insets.bottom, 16),
          },
        ]}
      >
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            tab={tab}
            isActive={activeTab === tab}
            onPress={() => setActiveTab(tab)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Match design system background
  },
  content: {
    flex: 1,
  },
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 64,
    borderRadius: 28, // Rounded 28px
    backgroundColor: '#FFFFFF', // Floating white navigation
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    // Very soft shadow
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  tabButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  activeCapsule: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6D28D9', // Purple capsule
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  inactiveTab: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIcon: {
    color: '#FFFFFF', // White icon
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 6,
  },
  activeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  inactiveIcon: {
    color: '#94A3B8', // Gray icon
    fontSize: 18,
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC',
  },
  placeholderText: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '800',
  },
});

export default BottomTabNavigator;
