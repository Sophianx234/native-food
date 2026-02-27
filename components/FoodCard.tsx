import { FoodCard } from '@/data/food'
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react'
import { Image, Text, View } from 'react-native'


export default function FoodCardItem(item: FoodCard) {
  return(

    <Link href={`../restaurant/${item.id}`} className="bg-white  rounded-3xl w-72 mb-5 overflow-hidden shadow-sm border border-gray-100">
    {/* Image Section */}
    <Image source={item.image} className="w-full h-48" resizeMode="cover" />
    
    {/* Heart Icon Overlay */}
    <View className="absolute top-4 right-4 bg-white/80 p-2 rounded-full">
      <Ionicons 
        name={item.isFavorite ? "heart" : "heart-outline"} 
        size={20} 
        color={item.isFavorite ? "red" : "black"} 
        />
    </View>

    {/* Content */}
    <View className="p-4">
      <View className="flex-row justify-between items-center mb-1">
        <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
        <View className="flex-row items-center bg-green-50 px-2 py-1 rounded-lg">
          <Ionicons name="star" size={14} color="#fab005" />
          <Text className="text-green-700 font-bold text-xs ml-1">{item.rating}</Text>
        </View>
      </View>

      <Text className="text-gray-500 text-sm  mb-3" numberOfLines={5} >
        {item.description}
      </Text>

      <View className="flex-row items-center border-t border-gray-50 pt-3 gap-4">
        <View className="flex-row items-center">
          <Ionicons name="time-outline" size={16} color="gray" />
          <Text className="text-gray-600 text-xs ml-1">{item.deliveryTime}</Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="bicycle-outline" size={16} color="gray" />
          <Text className="text-gray-600 text-xs ml-1">{item.deliveryFee}</Text>
        </View>
      </View>
    </View>
  </Link>
);
}