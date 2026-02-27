import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

export default function SearchBar() {
  return (
    <View className='flex-row items-center gap-1  ' >

      <View className='border flex-1 justify-center border-gray-300 rounded-full px-5 py-4  flex-row items-center gap-3' >
        <Ionicons name='search-outline' size={20} color='black' />
        <TextInput placeholder='Food' className='flex-1'/>
        <View className='border-l flex-row items-center gap-2 justify-center  border-gray-400 pl-3'>

        <Ionicons name='location-outline' size={20} color='black' />
        <Text className=''>New York, NYC</Text>
        </View>
      </View>
      <TouchableOpacity className=' bg-orange-400 rounded-full p-3' >

      <Ionicons name='options-outline' size={20} color='white' className=' -rotate-90' />
      </TouchableOpacity>
      </View>
  )
}