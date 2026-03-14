import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { BRICK_COLORS } from '../utils/colors';
import { BrickColor } from '../types';

interface LoadingBricksProps {
  message?: string;
}

const colors: BrickColor[] = ['red', 'blue', 'yellow', 'green', 'orange'];

const AnimatedBrick = ({
  color,
  delay,
}: {
  color: BrickColor;
  delay: number;
}) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const brickColor = BRICK_COLORS[color];

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(translateY, {
          toValue: -15,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.delay(400),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [delay, translateY]);

  return (
    <Animated.View
      style={[
        styles.brick,
        { transform: [{ translateY }] },
      ]}
    >
      {/* Stud */}
      <View style={[styles.stud, { backgroundColor: brickColor }]}>
        <View style={styles.studInner} />
      </View>
      {/* Body */}
      <View style={[styles.brickBody, { backgroundColor: brickColor }]} />
      {/* Shadow */}
      <View style={[styles.brickShadow, { backgroundColor: brickColor, opacity: 0.7 }]} />
    </Animated.View>
  );
};

export const LoadingBricks: React.FC<LoadingBricksProps> = ({
  message = 'Building your trends...',
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.bricksRow}>
        {colors.map((color, index) => (
          <AnimatedBrick
            key={color}
            color={color}
            delay={index * 100}
          />
        ))}
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  bricksRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  brick: {
    alignItems: 'center',
  },
  stud: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -4,
    zIndex: 1,
  },
  studInner: {
    width: 8,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    position: 'absolute',
    top: 2,
  },
  brickBody: {
    width: 28,
    height: 20,
    borderRadius: 2,
  },
  brickShadow: {
    width: 28,
    height: 4,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    marginTop: -2,
  },
  message: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default LoadingBricks;
