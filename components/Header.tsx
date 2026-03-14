import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { PRIMARY_ORANGE } from '../utils/colors';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  rightAction?: {
    icon: string;
    onPress: () => void;
  };
  leftAction?: {
    icon: string;
    onPress: () => void;
  };
}

// LEGO-style logo brick
const LogoBrick = () => (
  <View style={styles.logoBrick}>
    <View style={styles.logoStuds}>
      <View style={styles.logoStud} />
      <View style={styles.logoStud} />
    </View>
    <View style={styles.logoBody}>
      <Text style={styles.logoText}>BT</Text>
    </View>
    <View style={styles.logoShadow} />
  </View>
);

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showLogo = true,
  rightAction,
  leftAction,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Left action or logo */}
        <View style={styles.leftSection}>
          {leftAction ? (
            <TouchableOpacity onPress={leftAction.onPress} style={styles.actionButton}>
              <Text style={styles.actionIcon}>{leftAction.icon}</Text>
            </TouchableOpacity>
          ) : showLogo ? (
            <LogoBrick />
          ) : (
            <View style={styles.placeholder} />
          )}
        </View>

        {/* Center - Title */}
        <View style={styles.centerSection}>
          {title && <Text style={styles.title}>{title}</Text>}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>

        {/* Right action */}
        <View style={styles.rightSection}>
          {rightAction ? (
            <TouchableOpacity onPress={rightAction.onPress} style={styles.actionButton}>
              <Text style={styles.actionIcon}>{rightAction.icon}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.placeholder} />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: PRIMARY_ORANGE,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: PRIMARY_ORANGE,
  },
  leftSection: {
    width: 60,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
  },
  rightSection: {
    width: 60,
    alignItems: 'flex-end',
  },
  placeholder: {
    width: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  // Logo Brick Styles
  logoBrick: {
    alignItems: 'center',
  },
  logoStuds: {
    flexDirection: 'row',
    gap: 4,
    backgroundColor: PRIMARY_ORANGE,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  logoStud: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EA580C',
  },
  logoBody: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  logoText: {
    fontSize: 14,
    fontWeight: '900',
    color: PRIMARY_ORANGE,
    letterSpacing: 1,
  },
  logoShadow: {
    width: 36,
    height: 3,
    backgroundColor: '#E5E7EB',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
});

export default Header;
