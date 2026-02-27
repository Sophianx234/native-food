import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { foodItems } from '@/data/food'
import FoodCardItem from './FoodCard'

export default function FoodList() {
  return (
    <View className='pt-4'>
      <FlatList data={foodItems} contentContainerStyle={{gap:16}} horizontal showsHorizontalScrollIndicator={false} renderItem={({item})=>{
        return(
          <FoodCardItem  {...item} />
        )
      }}/>
    </View>
  )
}