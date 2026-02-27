import { View, Text, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import SearchBar from '@/components/SearchBar'
import Categories from '@/components/Categories'
import Restaurant from '@/components/Restaurant'
import FoodList from '@/components/FoodList'

export default function index() {
  return (
    <SafeAreaView className='bg-white flex-1'>

    <View className='px-4 mt-5'>
      
      <FlatList data={[1]}
      ListHeaderComponent={()=>{
        return(
<View>
  <SearchBar/>
      <Categories/>
</View>
        )
      }}  contentContainerStyle={{gap:16}} showsVerticalScrollIndicator={false} renderItem={({item})=><Restaurant />}/>

      
    </View>
    </SafeAreaView>
  )
}