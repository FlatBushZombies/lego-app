import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { PRIMARY_ORANGE } from '../../../utils/colors';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

// Large animated LEGO brick logo
const AnimatedLogo = () => {
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.logoContainer,
        {
          opacity: opacityAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {/* Logo studs */}
      <View style={styles.logoStuds}>
        <View style={styles.logoStud}>
          <View style={styles.logoStudHighlight} />
        </View>
        <View style={styles.logoStud}>
          <View style={styles.logoStudHighlight} />
        </View>
        <View style={styles.logoStud}>
          <View style={styles.logoStudHighlight} />
        </View>
        <View style={styles.logoStud}>
          <View style={styles.logoStudHighlight} />
        </View>
      </View>

      {/* Logo body */}
      <View style={styles.logoBody}>
        <Text style={styles.logoText}>BT</Text>
      </View>

      {/* Logo shadow */}
      <View style={styles.logoShadow} />
    </Animated.View>
  );
};

// Animated brick that falls into place
const FallingBrick = ({
  color,
  delay,
  startX,
}: {
  color: string;
  delay: number;
  startX: number;
}) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
    ]);
    animation.start();
  }, [delay]);

  return (
    <Animated.View
      style={[
        styles.fallingBrick,
        {
          backgroundColor: color,
          left: startX,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={[styles.fallingBrickStud, { backgroundColor: color }]} />
    </Animated.View>
  );
};

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const textOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate text after logo
    Animated.sequence([
      Animated.delay(600),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.delay(200),
      Animated.timing(subtitleOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate after animation
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  const brickColors = ['#C91A09', '#0055BF', '#F2CD37', '#237841', '#A5499C'];

  return (
    <View style={styles.container}>
      {/* Background decorative bricks */}
      {brickColors.map((color, index) => (
        <FallingBrick
          key={index}
          color={color}
          delay={index * 150}
          startX={(width / 6) * (index + 0.5) - 15}
        />
      ))}

      {/* Main content */}
      <View style={styles.content}>
        <AnimatedLogo />

        <Animated.Text style={[styles.appName, { opacity: textOpacity }]}>
          BrickTrends
        </Animated.Text>

        <Animated.Text style={[styles.tagline, { opacity: subtitleOpacity }]}>
          Build Your World of Trends
        </Animated.Text>
      </View>

      {/* Bottom decorative element */}
      <View style={styles.bottomDecoration}>
        <View style={styles.bottomBrick} />
        <View style={styles.bottomBrick} />
        <View style={styles.bottomBrick} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRIMARY_ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoStuds: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  logoStud: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  logoStudHighlight: {
    width: 12,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 3,
    position: 'absolute',
    top: 4,
    left: 6,
  },
  logoBody: {
    width: 140,
    height: 80,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: PRIMARY_ORANGE,
    letterSpacing: 4,
  },
  logoShadow: {
    width: 140,
    height: 10,
    backgroundColor: '#E5E7EB',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  appName: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 8,
    fontWeight: '500',
  },
  fallingBrick: {
    position: 'absolute',
    width: 30,
    height: 20,
    borderRadius: 4,
    top: height * 0.15,
  },
  fallingBrickStud: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
    top: -8,
    left: 9,
    opacity: 0.7,
  },
  bottomDecoration: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 2,
  },
  bottomBrick: {
    width: width / 3,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});

export default SplashScreen;
