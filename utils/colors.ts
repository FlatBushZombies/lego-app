import { BrickColor, TrendCategory } from '../types';

export const BRICK_COLORS: Record<BrickColor, string> = {
  red: '#C91A09',
  blue: '#0055BF',
  yellow: '#F2CD37',
  green: '#237841',
  orange: '#FE8A18',
  purple: '#A5499C',
  teal: '#008F9B',
  pink: '#FC97AC',
  lime: '#BBE90B',
};

export const BRICK_COLORS_DARK: Record<BrickColor, string> = {
  red: '#9A1407',
  blue: '#003F8F',
  yellow: '#C9A82A',
  green: '#1A5C31',
  orange: '#CB6E13',
  purple: '#7D3775',
  teal: '#006B74',
  pink: '#D97A8C',
  lime: '#96BA09',
};

export const CATEGORY_COLORS: Record<TrendCategory, BrickColor> = {
  technology: 'blue',
  entertainment: 'purple',
  sports: 'green',
  business: 'teal',
  science: 'lime',
  gaming: 'red',
  fashion: 'pink',
  food: 'yellow',
};

export const getCategoryColor = (category: TrendCategory): string => {
  const brickColor = CATEGORY_COLORS[category];
  return BRICK_COLORS[brickColor];
};

export const getRandomBrickColor = (): BrickColor => {
  const colors = Object.keys(BRICK_COLORS) as BrickColor[];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const PRIMARY_ORANGE = '#F97316';
export const PRIMARY_ORANGE_DARK = '#EA580C';
export const PRIMARY_ORANGE_LIGHT = '#FDBA74';

export const STUD_SHADOW = 'rgba(0,0,0,0.2)';
export const BRICK_SHADOW = 'rgba(0,0,0,0.15)';
