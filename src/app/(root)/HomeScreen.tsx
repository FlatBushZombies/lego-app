import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import Header from '../../../components/Header';
import SearchBar from '../../../components/SearchBar';
import BrickCard from '../../../components/BrickCard';
import CategoryBlock from '../../../components/CategoryBlock';
import TrendTower from '../../../components/TrendTower';
import LoadingBricks from '../../../components/LoadingBricks';
import { MOCK_TRENDS, CATEGORIES } from '../../../data/mockTrends';
import { Trend, Category, TrendCategory } from '../../../types';
import { PRIMARY_ORANGE } from '../../../utils/colors';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TrendCategory | null>(null);
  const [showTower, setShowTower] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const filteredTrends = MOCK_TRENDS.filter((trend) => {
    const matchesSearch = trend.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trend.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || trend.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleTrendPress = (trend: Trend) => {
    navigation.navigate('TrendDetail', { trend });
  };

  const handleCategoryPress = (category: Category) => {
    setSelectedCategory(
      selectedCategory === category.id ? null : category.id
    );
  };

  const renderHeader = () => (
    <>
      {/* Greeting Section */}
      <View style={styles.greetingSection}>
        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.greeting}>Hi there! 👋</Text>
            <Text style={styles.subGreeting}>Ready to explore trends?</Text>
          </View>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </View>
      </View>

      {/* Search */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onFilterPress={() => setShowTower(!showTower)}
      />

      {/* Categories Horizontal Scroll */}
      <View style={styles.categoriesSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.seeAll}>See all →</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((category) => (
            <CategoryBlock
              key={category.id}
              category={category}
              selected={selectedCategory === category.id}
              onPress={handleCategoryPress}
            />
          ))}
        </ScrollView>
      </View>

      {/* Trend Tower (toggleable) */}
      {showTower && <TrendTower trends={filteredTrends} />}

      {/* Trending Now Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {selectedCategory 
            ? `${CATEGORIES.find(c => c.id === selectedCategory)?.name} Trends`
            : 'Trending Now'
          }
        </Text>
        <Text style={styles.trendCount}>
          {filteredTrends.length} trends
        </Text>
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <Header
        showLogo
        rightAction={{ icon: '🔔', onPress: () => {} }}
      />
      
      <FlatList
        data={filteredTrends}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BrickCard trend={item} onPress={handleTrendPress} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🧱</Text>
            <Text style={styles.emptyTitle}>No bricks found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or filters
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={PRIMARY_ORANGE}
            colors={[PRIMARY_ORANGE]}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    paddingBottom: 100,
  },
  greetingSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  subGreeting: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    marginRight: 6,
  },
  liveText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EF4444',
    letterSpacing: 1,
  },
  categoriesSection: {
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F97316',
  },
  trendCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  categoriesScroll: {
    paddingHorizontal: 10,
    paddingBottom: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default HomeScreen;
