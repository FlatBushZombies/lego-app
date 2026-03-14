import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { BrickColor } from '../types';
import { BRICK_COLORS, BRICK_COLORS_DARK, PRIMARY_ORANGE, PRIMARY_ORANGE_DARK } from '../utils/colors';

interface BrickButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  color?: BrickColor;
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const BrickButton: React.FC<BrickButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  color,
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  fullWidth = false,
}) => {
  const getBackgroundColor = () => {
    if (variant === 'outline') return 'transparent';
    if (color) return BRICK_COLORS[color];
    return PRIMARY_ORANGE;
  };

  const getShadowColor = () => {
    if (variant === 'outline') return 'transparent';
    if (color) return BRICK_COLORS_DARK[color];
    return PRIMARY_ORANGE_DARK;
  };

  const getTextColor = () => {
    if (variant === 'outline') return color ? BRICK_COLORS[color] : PRIMARY_ORANGE;
    return '#FFFFFF';
  };

  const getPadding = () => {
    switch (size) {
      case 'small':
        return { paddingVertical: 8, paddingHorizontal: 16 };
      case 'large':
        return { paddingVertical: 16, paddingHorizontal: 32 };
      default:
        return { paddingVertical: 12, paddingHorizontal: 24 };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return 12;
      case 'large':
        return 18;
      default:
        return 14;
    }
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.container,
        fullWidth && styles.fullWidth,
        (disabled || loading) && styles.disabled,
      ]}
    >
      {({ pressed }) => (
        <>
          {/* Studs on top */}
          <View
            style={[
              styles.studs,
              { backgroundColor: getBackgroundColor() },
              variant === 'outline' && {
                borderWidth: 2,
                borderColor: color ? BRICK_COLORS[color] : PRIMARY_ORANGE,
                borderBottomWidth: 0,
              },
            ]}
          >
            <View style={[styles.stud, { backgroundColor: getShadowColor() }]} />
            <View style={[styles.stud, { backgroundColor: getShadowColor() }]} />
          </View>

          {/* Main button body */}
          <View
            style={[
              styles.body,
              getPadding(),
              { backgroundColor: getBackgroundColor() },
              variant === 'outline' && {
                borderWidth: 2,
                borderColor: color ? BRICK_COLORS[color] : PRIMARY_ORANGE,
                borderTopWidth: 0,
                borderBottomWidth: 0,
              },
              pressed && !disabled && styles.pressed,
            ]}
          >
            {loading ? (
              <ActivityIndicator color={getTextColor()} />
            ) : (
              <View style={styles.content}>
                {icon && <View style={styles.icon}>{icon}</View>}
                <Text
                  style={[
                    styles.text,
                    { color: getTextColor(), fontSize: getFontSize() },
                  ]}
                >
                  {title}
                </Text>
              </View>
            )}
          </View>

          {/* Bottom shadow */}
          <View
            style={[
              styles.shadow,
              { backgroundColor: getShadowColor() },
              variant === 'outline' && {
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderColor: color ? BRICK_COLORS[color] : PRIMARY_ORANGE,
                borderTopWidth: 0,
              },
              pressed && !disabled && styles.shadowPressed,
            ]}
          />
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  disabled: {
    opacity: 0.5,
  },
  studs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 4,
    paddingHorizontal: 16,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  stud: {
    width: 12,
    height: 12,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 1,
  },
  body: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  pressed: {
    opacity: 0.9,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icon: {
    marginRight: 4,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  shadow: {
    height: 4,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  shadowPressed: {
    height: 2,
  },
});

export default BrickButton;
