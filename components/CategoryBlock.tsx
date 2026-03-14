import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Category } from '../types';
import { BRICK_COLORS, BRICK_COLORS_DARK } from '../utils/colors';

interface CategoryBlockProps {
  category: Category;
  selected?: boolean;
  onPress: (category: Category) => void;
  compact?: boolean;
}

// Icon components (simplified SVG-like representations)
const CategoryIcon = ({ name, color }: { name: string; color: string }) => {
  // Simple icon representations
  const iconMap: Record<string, string> = {
    cpu: '💻',
    film: '🎬',
    trophy: '🏆',
    briefcase: '💼',
    flask: '🔬',
    gamepad: '🎮',
    shirt: '👕',
    utensils: '🍴',
  };

  return (
    <Text style={[styles.icon, { color }]}>
      {iconMap[name] || '📦'}
    </Text>
  );
};

export const CategoryBlock: React.FC<CategoryBlockProps> = ({
  category,
  selected = false,
  onPress,
  compact = false,
}) => {
  const brickColor = BRICK_COLORS[category.color];
  const brickColorDark = BRICK_COLORS_DARK[category.color];

  return (
    <Pressable
      onPress={() => onPress(category)}
      style={({ pressed }) => [
        styles.container,
        compact && styles.compact,
        pressed && styles.pressed,
      ]}
    >
      {/* Stud on top */}
      <View style={[styles.studContainer, { backgroundColor: brickColor }]}>
        <View style={[styles.stud, { backgroundColor: brickColorDark }]}>
          <View style={styles.studHighlight} />
        </View>
      </View>

      {/* Block body */}
      <View
        style={[
          styles.body,
          { backgroundColor: brickColor },
          compact && styles.bodyCompact,
          selected && styles.selected,
        ]}
      >
        <CategoryIcon name={category.icon} color="#FFFFFF" />
        {!compact && (
          <>
            <Text style={styles.name}>{category.name}</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{category.trendCount}</Text>
            </View>
          </>
        )}
      </View>

      {/* Bottom depth */}
      <View
        style={[
          styles.shadow,
          { backgroundColor: brickColorDark },
          compact && styles.shadowCompact,
        ]}
      />

      {/* Selection indicator */}
      {selected && (
        <View style={styles.selectionRing}>
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 6,
  },
  compact: {
    marginHorizontal: 4,
  },
  pressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },
  studContainer: {
    padding: 4,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    alignItems: 'center',
  },
  stud: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 1,
  },
  studHighlight: {
    width: 8,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 2,
    position: 'absolute',
    top: 2,
  },
  body: {
    width: 80,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  bodyCompact: {
    width: 50,
    paddingVertical: 8,
  },
  selected: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  countBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 6,
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  shadow: {
    width: 80,
    height: 4,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  shadowCompact: {
    width: 50,
  },
  selectionRing: {
    position: 'absolute',
    top: -4,
    right: -4,
  },
  checkmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default CategoryBlock;
