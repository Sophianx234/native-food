import { Ionicons } from '@expo/vector-icons';

export interface Category {
  id: string;
  name: string;
  placesCount: number;
  iconName: keyof typeof Ionicons.glyphMap; // Type-safe icon names
  backgroundColor: string;
}

export const categories: Category[] = [
  {
    id: 'cat_street_food',
    name: 'Street Food',
    placesCount: 2,
    iconName: 'fast-food-outline',
    backgroundColor: '#E8DCD9',
  },
  {
    id: 'cat_burger',
    name: 'Burger',
    placesCount: 26,
    iconName: 'restaurant-outline',
    backgroundColor: '#F5EFCF',
  },
  {
    id: 'cat_american',
    name: 'American',
    placesCount: 17,
    iconName: 'flag-outline',
    backgroundColor: '#F5EFCF',
  },
  {
    id: 'cat_chicken',
    name: 'Chicken',
    placesCount: 10,
    iconName: 'nutrition-outline',
    backgroundColor: '#F4D7C7',
  },
  {
    id: 'cat_pizza',
    name: 'Pizza',
    placesCount: 42,
    iconName: 'pizza-outline',
    backgroundColor: '#E5E5E5',
  },
  {
    id: 'cat_bbq',
    name: 'BBQ',
    placesCount: 8,
    iconName: 'flame-outline',
    backgroundColor: '#E5E5E5',
  },
];