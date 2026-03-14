import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Trend } from '../types';
import { BRICK_COLORS, BRICK_COLORS_DARK } from '../utils/colors';

interface TrendTowerProps {
  trends: Trend[];
  maxHeight?: number;
}

const TowerBrick = ({
  trend,
  width,
}: {
  trend: Trend;
  width: number;
}) => {
  const brickColor = BRICK_COLORS[trend.brickColor];
  const brickColorDark = BRICK_COLORS_DARK[trend.brickColor];
  const studCount = Math.max(2, Math.floor(width / 25));

  return (
    <View style={[styles.brick, { width }]}>
      {/* Studs */}
      <View style={[styles.studs, { backgroundColor: brickColor }]}>
        {Array.from({ length: studCount }).map((_, i) => (
          <View key={i} style={[styles.stud, { backgroundColor: brickColorDark }]} />
        ))}
      </View>
      
      {/* Body */}
      <View style={[styles.brickBody, { backgroundColor: brickColor }]}>
        <Text style={styles.brickLabel} numberOfLines={1}>
          {trend.title.split(' ').slice(0, 2).join(' ')}
        </Text>
        <Text style={styles.brickValue}>{trend.popularity}%</Text>
      </View>
      
      {/* Shadow */}
      <View style={[styles.brickShadow, { backgroundColor: brickColorDark }]} />
    </View>
  );
};

export const TrendTower: React.FC<TrendTowerProps> = ({
  trends,
  maxHeight = 300,
}) => {
  // Sort trends by popularity descending
  const sortedTrends = [...trends].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
  const maxPopularity = Math.max(...sortedTrends.map(t => t.popularity));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trend Tower</Text>
      <Text style={styles.subtitle}>Top trends stacked by popularity</Text>
      
      <View style={styles.towerContainer}>
        {/* Base plate */}
        <View style={styles.basePlate}>
          <View style={styles.basePlateTop} />
          <View style={styles.basePlateBottom} />
        </View>

        {/* Tower of bricks */}
        <View style={styles.tower}>
          {sortedTrends.reverse().map((trend, index) => {
            const normalizedWidth = (trend.popularity / maxPopularity) * 200 + 80;
            return (
              <TowerBrick
                key={trend.id}
                trend={trend}
                width={normalizedWidth}
              />
            );
          })}
        </View>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {sortedTrends.reverse().map((trend, index) => (
          <View key={trend.id} style={styles.legendItem}>
            <View
              style={[
                styles.legendColor,
                { backgroundColor: BRICK_COLORS[trend.brickColor] },
              ]}
            />
            <Text style={styles.legendText} numberOfLines={1}>
              {trend.title}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  towerContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  basePlate: {
    width: 300,
    marginTop: 8,
  },
  basePlateTop: {
    height: 8,
    backgroundColor: '#4B5563',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  basePlateBottom: {
    height: 4,
    backgroundColor: '#374151',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  tower: {
    alignItems: 'center',
    flexDirection: 'column-reverse',
  },
  brick: {
    alignItems: 'center',
    marginBottom: -2,
  },
  studs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  stud: {
    width: 10,
    height: 10,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 1,
  },
  brickBody: {
    width: '100%',
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  brickLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
  },
  brickValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 8,
  },
  brickShadow: {
    width: '100%',
    height: 3,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  legend: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: 10,
  },
  legendText: {
    fontSize: 13,
    color: '#4B5563',
    flex: 1,
  },
});

export default TrendTower;
