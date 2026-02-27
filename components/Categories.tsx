import { categories } from '@/data/categories';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

export default function Categories() {
  const [activeId, setActiveId] = useState(categories[0]?.id);
  return (
    <View className='mt-5'>
      <FlatList data={categories} contentContainerStyle={{gap:20}} showsHorizontalScrollIndicator={false} horizontal renderItem={({item})=>{
        return (
          <Pressable className={`    items-center  justify-center`} onPress={()=>setActiveId(item.id)}>
            <View className={`bg-gray-200  rounded-full  size-16 items-center justify-center mb-3 ${item.id === activeId ? 'bg-zinc-500' : ''}`} >

            <Ionicons name={item.iconName} size={28} color='black' />
            </View>

            <Text className=' font-bold  mb-3 text-wrap' >{item.name}</Text>
          </Pressable>
        )
      }}
      
      keyExtractor={(item)=>item.id}/>
    </View>
  )
}