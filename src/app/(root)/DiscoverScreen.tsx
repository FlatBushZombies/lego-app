import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import Header from '../../../components/Header';
import CategoryBlock from '../../../components/CategoryBlock';
import BrickButton from '../../../components/BrickButton';
import { CATEGORIES, MOCK_TRENDS } from '../../../data/mockTrends';
import { BRICK_COLORS, PRIMARY_ORANGE } from '../../../utils/colors';
import { Category, Trend } from '../../../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

// Featured brick card for discover page
const FeaturedBrickCard = ({
  trend,
  onPress,
}: {
  trend: Trend;
  onPress: () => void;
}) => {
  const brickColor = BRICK_COLORS[trend.brickColor];

  return (
    <TouchableOpacity onPress={onPress} style={styles.featuredCard}>
      {/* Studs */}
      <View style={[styles.featuredStuds, { backgroundColor: brickColor }]}>
        <View style={styles.featuredStud} />
        <View style={styles.featuredStud} />
        <View style={styles.featuredStud} />
      </View>

      {/* Body */}
      <View style={[styles.featuredBody, { backgroundColor: brickColor }]}>
        <Text style={styles.featuredCategory}>
          {trend.category.toUpperCase()}
        </Text>
        <Text style={styles.featuredTitle} numberOfLines={2}>
          {trend.title}
        </Text>
        <View style={styles.featuredFooter}>
          <Text style={styles.featuredPopularity}>
            {trend.popularity}% popularity
          </Text>
        </View>
      </View>

      {/* Shadow */}
      <View style={[styles.featuredShadow, { backgroundColor: brickColor, opacity: 0.7 }]} />
    </TouchableOpacity>
  );
};

// Daily Challenge Card
const DailyChallengeCard = () => (
  <View style={styles.challengeCard}>
    <View style={styles.challengeHeader}>
      <Text style={styles.challengeEmoji}>🏆</Text>
      <View>
        <Text style={styles.challengeTitle}>Daily Challenge</Text>
        <Text style={styles.challengeSubtitle}>Build your knowledge!</Text>
      </View>
    </View>
    <Text style={styles.challengeQuestion}>
      Can you guess which trend will be #1 tomorrow?
    </Text>
    <View style={styles.challengeOptions}>
      <TouchableOpacity style={styles.challengeOption}>
        <Text style={styles.challengeOptionText}>AI & Tech</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.challengeOption}>
        <Text style={styles.challengeOptionText}>Sports</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.challengeOption}>
        <Text style={styles.challengeOptionText}>Entertainment</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export const DiscoverScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const toggleCategory = (category: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(category.id)
        ? prev.filter((id) => id !== category.id)
        : [...prev, category.id]
    );
  };

  const topTrends = [...MOCK_TRENDS]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);

  const risingTrends = [...MOCK_TRENDS]
    .sort((a, b) => b.changePercent - a.changePercent)
    .filter((t) => t.change === 'up')
    .slice(0, 4);

  return (
    <View style={styles.container}>
      <Header
        title="Discover"
        subtitle="Explore the world of trends"
        showLogo={false}
      />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Challenge */}
        <DailyChallengeCard />

        {/* Categories Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Build Your Feed</Text>
          <Text style={styles.sectionSubtitle}>
            Select categories to stack your personalized trends
          </Text>
          <View style={styles.categoriesGrid}>
            {CATEGORIES.map((category) => (
              <CategoryBlock
                key={category.id}
                category={category}
                selected={selectedCategories.includes(category.id)}
                onPress={toggleCategory}
              />
            ))}
          </View>
          {selectedCategories.length > 0 && (
            <BrickButton
              title={`Apply ${selectedCategories.length} Categories`}
              onPress={() => {
                // Navigate with filters
                navigation.navigate('Home');
              }}
              fullWidth
            />
          )}
        </View>

        {/* Top Trends */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Bricks</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.trendGrid}>
            {topTrends.map((trend) => (
              <FeaturedBrickCard
                key={trend.id}
                trend={trend}
                onPress={() => navigation.navigate('TrendDetail', { trend })}
              />
            ))}
          </View>
        </View>

        {/* Rising Fast */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>Rising Fast</Text>
              <Text style={styles.risingBadge}>🚀</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.trendGrid}>
            {risingTrends.map((trend) => (
              <FeaturedBrickCard
                key={trend.id}
                trend={trend}
                onPress={() => navigation.navigate('TrendDetail', { trend })}
              />
            ))}
          </View>
        </View>

        {/* Shuffle Feature */}
        <View style={styles.shuffleSection}>
          <View style={styles.shuffleIcon}>
            <Text style={styles.shuffleEmoji}>🎲</Text>
          </View>
          <Text style={styles.shuffleTitle}>Feeling Lucky?</Text>
          <Text style={styles.shuffleSubtitle}>
            Shake your phone to discover a random trend!
          </Text>
          <BrickButton
            title="Shuffle Trends"
            onPress={() => {
              const randomTrend = MOCK_TRENDS[Math.floor(Math.random() * MOCK_TRENDS.length)];
              navigation.navigate('TrendDetail', { trend: randomTrend });
            }}
            color="purple"
          />
        </View>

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
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 16,
  },
  risingBadge: {
    fontSize: 16,
    marginLeft: 6,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_ORANGE,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginBottom: 16,
    gap: 8,
  },
  trendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  featuredCard: {
    width: CARD_WIDTH,
    marginBottom: 8,
  },
  featuredStuds: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  featuredStud: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  featuredBody: {
    padding: 14,
    minHeight: 100,
  },
  featuredCategory: {
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1,
    marginBottom: 6,
  },
  featuredTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  featuredFooter: {
    marginTop: 'auto',
    paddingTop: 8,
  },
  featuredPopularity: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  featuredShadow: {
    height: 5,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  challengeCard: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: PRIMARY_ORANGE,
    shadowColor: PRIMARY_ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  challengeEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  challengeSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  challengeQuestion: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 16,
    lineHeight: 22,
  },
  challengeOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  challengeOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: '#FFF7ED',
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  challengeOptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_ORANGE,
  },
  shuffleSection: {
    marginHorizontal: 16,
    marginTop: 32,
    backgroundColor: '#EDE9FE',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  shuffleIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  shuffleEmoji: {
    fontSize: 28,
  },
  shuffleTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#5B21B6',
    marginBottom: 4,
  },
  shuffleSubtitle: {
    fontSize: 14,
    color: '#7C3AED',
    textAlign: 'center',
    marginBottom: 16,
  },
  bottomPadding: {
    height: 100,
  },
});

export default DiscoverScreen;
