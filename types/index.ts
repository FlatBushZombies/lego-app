export interface Trend {
  id: string;
  title: string;
  description: string;
  category: TrendCategory;
  popularity: number; // 1-100
  change: 'up' | 'down' | 'stable';
  changePercent: number;
  source: string;
  timestamp: string;
  imageUrl?: string;
  brickColor: BrickColor;
  relatedTrends?: string[];
}

export type TrendCategory = 
  | 'technology'
  | 'entertainment'
  | 'sports'
  | 'business'
  | 'science'
  | 'gaming'
  | 'fashion'
  | 'food';

export type BrickColor = 
  | 'red'
  | 'blue'
  | 'yellow'
  | 'green'
  | 'orange'
  | 'purple'
  | 'teal'
  | 'pink'
  | 'lime';

export interface Category {
  id: TrendCategory;
  name: string;
  icon: string;
  color: BrickColor;
  trendCount: number;
}

export interface UserPreferences {
  selectedCategories: TrendCategory[];
  notificationsEnabled: boolean;
  widgetTrendCount: number;
  darkMode: boolean;
}

export interface TrendBlock {
  trendId: string;
  position: number;
  size: 'small' | 'medium' | 'large';
}
