import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { foodItems } from '@/data/food';
import { Ionicons } from '@expo/vector-icons';
import CartItem from '@/components/CartItem';

export default function FoodDetails() {
  const { id } = useLocalSearchParams()
  console.log('FoodDetails rendered with id:', id);
  const food = foodItems.find(item => item.id === id)
  
  if (!food) {
    return (
      <SafeAreaView className='flex-1 justify-center items-center'>
        <Text className='text-red-500 text-lg'>Food not found</Text>
      </SafeAreaView>
    )
  }
  
  return (
    <View className="flex-1 bg-white">
      {/* 1. Fixed Background Image */}
      <Image 
        source={food?.image} 
        className="absolute top-0 w-full h-[450px]" 
        resizeMode="cover" 
      />

      {/* 2. ScrollView covering the screen */}
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        {/* Transparent spacer to let the image show through before scrolling */}
        <View className="h-[380px] bg-transparent" />

        {/* 3. The sliding content card */}
        <View className='pt-8 pb-32 rounded-t-[40px] px-8 bg-white shadow-2xl min-h-[700px]'>
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className='text-3xl font-extrabold text-gray-900'>{food.name}</Text>
              <View className="flex-row items-center mt-2 gap-2">
                <Ionicons name="star" size={18} color="#FFD700" />
                <Text className="font-bold">{food.rating}</Text>
                <Text className="text-gray-400">({food.reviewCount} reviews)</Text>
              </View>
            </View>
            <Text className="text-2xl font-bold text-teal-600">${food.price}</Text>
          </View>
          
          <View className="h-[1px] bg-gray-100 my-6" />

          <Text className='text-gray-500 leading-6 text-base'>{food.description}</Text>

          {/* Delivery Info Row */}
          <View className="flex-row mt-8 justify-between bg-gray-50 p-5 rounded-3xl">
            <View className="items-center flex-1 border-r border-gray-200">
              <Ionicons name="bicycle-outline" size={24} color="gray" />
              <Text className='text-gray-400 text-xs mt-1'>Delivery</Text>
              <Text className='font-bold'>{food.deliveryFee}</Text>
            </View>
            <View className="items-center flex-1">
              <Ionicons name="time-outline" size={24} color="gray" />
              <Text className='text-gray-400 text-xs mt-1'>Time</Text>
              <Text className='font-bold'>{food.deliveryTime}</Text>
            </View>
          </View>
      <CartItem/>
      <CartItem/>
      <CartItem/>
      <CartItem/>
      <CartItem/>
        </View>
      </ScrollView>
        
      {/* 4. Fixed Bottom "Add to Cart" Button outside the ScrollView */}
      {/* Added pb-10 so it sits nicely above the bottom edge of modern phones */}
      <View className="absolute bottom-0 w-full px-8 pb-10 pt-4 bg-white border-t border-gray-100">
        <TouchableOpacity className="bg-orange-500 py-4 rounded-2xl items-center shadow-sm shadow-orange-500/40">
          <Text className="text-white font-bold text-lg">Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}