import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

import BrickButton from '../../../components/BrickButton';
import { Trend } from '../../../types';
import { BRICK_COLORS, BRICK_COLORS_DARK, PRIMARY_ORANGE } from '../../../utils/colors';
import { MOCK_TRENDS } from '../../../data/mockTrends';

// Mini brick component for visual interest
const MiniBrick = ({ color }: { color: string }) => (
  <View style={styles.miniBrick}>
    <View style={[styles.miniBrickStud, { backgroundColor: color }]} />
    <View style={[styles.miniBrickBody, { backgroundColor: color }]} />
  </View>
);

export const TrendDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { trend } = route.params as { trend: Trend };
  
  const [isFollowing, setIsFollowing] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const brickColor = BRICK_COLORS[trend.brickColor];
  const brickColorDark = BRICK_COLORS_DARK[trend.brickColor];

  const relatedTrends = trend.relatedTrends
    ? MOCK_TRENDS.filter((t) => trend.relatedTrends?.includes(t.id))
    : [];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this trend: ${trend.title}`,
        title: trend.title,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diffHours = Math.floor((now.getTime() - then.getTime()) / (1000 * 60 * 60));
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <View style={styles.container}>
      {/* Header with brick pattern */}
      <SafeAreaView style={[styles.header, { backgroundColor: brickColor }]}>
        {/* Studs decoration */}
        <View style={styles.studDecoration}>
          {Array.from({ length: 8 }).map((_, i) => (
            <View key={i} style={[styles.headerStud, { backgroundColor: brickColorDark }]} />
          ))}
        </View>

        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => setIsBookmarked(!isBookmarked)}
              style={styles.headerAction}
            >
              <Text style={styles.headerActionIcon}>
                {isBookmarked ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShare} style={styles.headerAction}>
              <Text style={styles.headerActionIcon}>↗</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category badge */}
        <View style={[styles.categoryBadge, { backgroundColor: brickColorDark }]}>
          <Text style={styles.categoryText}>
            {trend.category.toUpperCase()}
          </Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{trend.title}</Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{trend.popularity}%</Text>
            <Text style={styles.statLabel}>Popularity</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={[
              styles.statValue,
              { color: trend.change === 'up' ? '#22C55E' : trend.change === 'down' ? '#EF4444' : '#FFFFFF' }
            ]}>
              {trend.change === 'up' ? '↑' : trend.change === 'down' ? '↓' : '●'} {trend.changePercent}%
            </Text>
            <Text style={styles.statLabel}>Change</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{getTimeAgo(trend.timestamp)}</Text>
            <Text style={styles.statLabel}>Updated</Text>
          </View>
        </View>
      </SafeAreaView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Description Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MiniBrick color={brickColor} />
            <Text style={styles.sectionTitle}>About this Trend</Text>
          </View>
          <Text style={styles.description}>{trend.description}</Text>
          <View style={styles.sourceRow}>
            <Text style={styles.sourceLabel}>Source:</Text>
            <Text style={styles.sourceValue}>{trend.source}</Text>
          </View>
        </View>

        {/* Popularity Meter */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MiniBrick color={brickColor} />
            <Text style={styles.sectionTitle}>Popularity Meter</Text>
          </View>
          <View style={styles.popularityMeter}>
            <View style={styles.popularityTrack}>
              <View
                style={[
                  styles.popularityFill,
                  { width: `${trend.popularity}%`, backgroundColor: brickColor },
                ]}
              />
            </View>
            <View style={styles.popularityLabels}>
              <Text style={styles.popularityLabel}>0</Text>
              <Text style={styles.popularityLabel}>50</Text>
              <Text style={styles.popularityLabel}>100</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <BrickButton
            title={isFollowing ? 'Following' : 'Follow Trend'}
            onPress={() => setIsFollowing(!isFollowing)}
            color={isFollowing ? 'green' : trend.brickColor}
            fullWidth
          />
        </View>

        {/* Related Trends */}
        {relatedTrends.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MiniBrick color={brickColor} />
              <Text style={styles.sectionTitle}>Related Trends</Text>
            </View>
            {relatedTrends.map((related) => (
              <TouchableOpacity
                key={related.id}
                style={styles.relatedItem}
                onPress={() => navigation.navigate('TrendDetail' as never, { trend: related } as never)}
              >
                <View
                  style={[
                    styles.relatedBrick,
                    { backgroundColor: BRICK_COLORS[related.brickColor] },
                  ]}
                />
                <View style={styles.relatedContent}>
                  <Text style={styles.relatedTitle}>{related.title}</Text>
                  <Text style={styles.relatedCategory}>
                    {related.category} • {related.popularity}% popularity
                  </Text>
                </View>
                <Text style={styles.relatedArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  studDecoration: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  headerStud: {
    width: 12,
    height: 12,
    borderRadius: 6,
    opacity: 0.5,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActionIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    marginLeft: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 12,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    paddingHorizontal: 16,
    marginBottom: 20,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 12,
    padding: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 4,
  },
  content: {
    flex: 1,
    marginTop: -12,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginLeft: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#4B5563',
  },
  sourceRow: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  sourceLabel: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  sourceValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 6,
  },
  miniBrick: {
    alignItems: 'center',
  },
  miniBrickStud: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginBottom: -3,
  },
  miniBrickBody: {
    width: 18,
    height: 14,
    borderRadius: 3,
  },
  popularityMeter: {
    marginTop: 8,
  },
  popularityTrack: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
  },
  popularityFill: {
    height: '100%',
    borderRadius: 6,
  },
  popularityLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  popularityLabel: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  actionButtons: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  relatedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  relatedBrick: {
    width: 6,
    height: 32,
    borderRadius: 3,
  },
  relatedContent: {
    flex: 1,
    marginLeft: 12,
  },
  relatedTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  relatedCategory: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  relatedArrow: {
    fontSize: 18,
    color: '#9CA3AF',
  },
  bottomPadding: {
    height: 40,
  },
});

export default TrendDetailScreen;
