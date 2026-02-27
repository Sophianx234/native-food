export interface FoodCard {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: string;
  image: any; // Use string if using URLs, or any for require()
  category: string;
  isFavorite: boolean;
}

export const foodItems: FoodCard[] = [
  {
    id: 'food_1',
    name: "Classic Wagyu Burger",
    description: "Double patty, aged cheddar, caramelized onions, brioche bun.",
    price: 15.99,
    rating: 4.8,
    reviewCount: 120,
    deliveryTime: "20-30 min",
    deliveryFee: "Free",
    image: require('@/assets/images/kfc-3.jpg'),
    category: 'cat_burger',
    isFavorite: true,
  },
  {
    id: 'food_2',
    name: "Truffle Mushroom Pizza",
    description: "Wild mushrooms, truffle oil, fresh mozzarella, and herbs.",
    price: 18.50,
    rating: 4.6,
    reviewCount: 85,
    deliveryTime: "30-40 min",
    deliveryFee: "$1.99",
    image: require('@/assets/images/kfc-3.jpg'),
    category: 'cat_pizza',
    isFavorite: false,
  },
  {
    id: 'food_3',
    name: "Spicy Salmon Roll",
    description: "Fresh salmon, cucumber, avocado, topped with spicy mayo.",
    price: 12.00,
    rating: 4.9,
    reviewCount: 210,
    deliveryTime: "15-25 min",
    deliveryFee: "Free",
    image: require('@/assets/images/kfc-2.jpg'),
    category: 'cat_street_food',
    isFavorite: false,
  },
  {
    id: 'food_4',
    name: "Honey Glazed BBQ Ribs",
    description: "Slow-cooked ribs with smoky honey BBQ sauce and slaw.",
    price: 22.00,
    rating: 4.7,
    reviewCount: 54,
    deliveryTime: "35-50 min",
    deliveryFee: "$2.50",
    image: require('@/assets/images/kfc-1.jpg'),
    category: 'cat_bbq',
    isFavorite: true,
  },
  {
    id: 'food_5',
    name: "Honey Glazed BBQ Ribs",
    description: "Slow-cooked ribs with smoky honey BBQ sauce and slaw.",
    price: 22.00,
    rating: 4.7,
    reviewCount: 54,
    deliveryTime: "35-50 min",
    deliveryFee: "$2.50",
    image: require('@/assets/images/sandwich-1.jpg'),
    category: 'cat_bbq',
    isFavorite: true,
  },
  {
    id: 'food_6',
    name: "Honey Glazed BBQ Ribs",
    description: "Slow-cooked ribs with smoky honey BBQ sauce and slaw.",
    price: 22.00,
    rating: 4.7,
    reviewCount: 54,
    deliveryTime: "35-50 min",
    deliveryFee: "$2.50",
    image: require('@/assets/images/rice-1.jpg'),
    category: 'cat_bbq',
    isFavorite: true,
  },
  {
    id: 'food_7',
    name: "Honey Glazed BBQ Ribs",
    description: "Slow-cooked ribs with smoky honey BBQ sauce and slaw.",
    price: 22.00,
    rating: 4.7,
    reviewCount: 54,
    deliveryTime: "35-50 min",
    deliveryFee: "$2.50",
    image: require('@/assets/images/rice-2.jpg'),
    category: 'cat_bbq',
    isFavorite: true,
  },
];