import { View, Text, Pressable } from 'react-native'
import React from 'react'
import FoodList from './FoodList'

export default function Restaurant() {
  return (
    <View className='mt-6'>
      <View className=' flex-row items-center'>

      <View className='flex-1 gap-1'>
      <Text className='text-xl font-extrabold'>Hot and Spicy</Text>
      <Text className='text-gray-500 font-medium '>soft and tender fried chicken</Text>

      </View>
      <Pressable className=' mt-5' onPress={()=>alert('Pressed')}>
        <Text className='text-orange-500 text-center font-extrabold'>See All</Text>
      </Pressable>
      </View>

      <FoodList/>
    </View>
  )
}