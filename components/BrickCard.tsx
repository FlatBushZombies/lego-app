import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Trend } from '../types';
import { BRICK_COLORS, BRICK_COLORS_DARK } from '../utils/colors';

interface BrickCardProps {
  trend: Trend;
  onPress: (trend: Trend) => void;
  size?: 'small' | 'medium' | 'large';
}

// LEGO Stud Component
const Stud = ({ color }: { color: string }) => (
  <View style={[styles.stud, { backgroundColor: color }]}>
    <View style={styles.studHighlight} />
  </View>
);

// Stud Row for top of brick
const StudRow = ({ count, color }: { count: number; color: string }) => (
  <View style={styles.studRow}>
    {Array.from({ length: count }).map((_, i) => (
      <Stud key={i} color={color} />
    ))}
  </View>
);

export const BrickCard: React.FC<BrickCardProps> = ({
  trend,
  onPress,
  size = 'medium',
}) => {
  const brickColor = BRICK_COLORS[trend.brickColor];
  const brickColorDark = BRICK_COLORS_DARK[trend.brickColor];
  
  const studCount = size === 'small' ? 2 : size === 'medium' ? 4 : 6;
  
  const getChangeIcon = () => {
    switch (trend.change) {
      case 'up':
        return '▲';
      case 'down':
        return '▼';
      default:
        return '●';
    }
  };
  
  const getChangeColor = () => {
    switch (trend.change) {
      case 'up':
        return '#22C55E';
      case 'down':
        return '#EF4444';
      default:
        return '#94A3B8';
    }
  };

  return (
    <Pressable
      onPress={() => onPress(trend)}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      {/* Studs on top */}
      <View style={[styles.studContainer, { backgroundColor: brickColor }]}>
        <StudRow count={studCount} color={brickColorDark} />
      </View>
      
      {/* Main brick body */}
      <View style={[styles.brickBody, { backgroundColor: brickColor }]}>
        {/* Category badge */}
        <View style={[styles.categoryBadge, { backgroundColor: brickColorDark }]}>
          <Text style={styles.categoryText}>
            {trend.category.toUpperCase()}
          </Text>
        </View>
        
        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>
          {trend.title}
        </Text>
        
        {/* Description */}
        {size !== 'small' && (
          <Text style={styles.description} numberOfLines={2}>
            {trend.description}
          </Text>
        )}
        
        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.popularity}>
            <View style={[styles.popularityBar, { width: `${trend.popularity}%` }]} />
            <Text style={styles.popularityText}>{trend.popularity}%</Text>
          </View>
          
          <View style={styles.change}>
            <Text style={[styles.changeIcon, { color: getChangeColor() }]}>
              {getChangeIcon()}
            </Text>
            <Text style={[styles.changePercent, { color: getChangeColor() }]}>
              {trend.changePercent}%
            </Text>
          </View>
        </View>
      </View>
      
      {/* Bottom shadow/depth effect */}
      <View style={[styles.brickShadow, { backgroundColor: brickColorDark }]} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  pressed: {
    transform: [{ translateY: 2 }],
    opacity: 0.95,
  },
  studContainer: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  studRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  stud: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 1,
    elevation: 2,
  },
  studHighlight: {
    width: 10,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    position: 'absolute',
    top: 3,
  },
  brickBody: {
    padding: 16,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 10,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  description: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  popularity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  popularityBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderRadius: 3,
    maxWidth: 100,
  },
  popularityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  change: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  changeIcon: {
    fontSize: 10,
  },
  changePercent: {
    fontSize: 12,
    fontWeight: '700',
  },
  brickShadow: {
    height: 6,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
});

export default BrickCard;
