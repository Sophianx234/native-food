import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

export default function CartItem() {
  const [quantity, setQuantity] = React.useState(1);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  return (
    // Outer Container: Added padding, white background, and rounded corners
    <View className='flex-row w-full gap-4 mt-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm'>
      
      {/* Image */}
      <Image 
        source={require('@/assets/images/kfc-1.jpg')} 
        className='size-24 rounded-xl' 
      />
      
      {/* Content Container: flex-1 is crucial here to fill remaining width */}
      <View className='flex-1 justify-between py-1'>
        
        {/* Top Section: Title & Desc */}
        <View>
          <Text className='font-bold text-lg text-gray-900'>Pizza</Text>
          <Text className='text-gray-500 text-sm mt-1' numberOfLines={1}>
            Cheezy garlic pizza
          </Text>
        </View>
        
        {/* Bottom Section: Price & Controls */}
        <View className='flex-row items-center justify-between w-full'>
          <Text className='font-bold text-lg text-teal-600'>$12.99</Text>
          
          {/* Quantity Controls UI */}
          <View className='flex-row items-center gap-4 bg-gray-50 rounded-full px-3 py-1 border border-gray-200'>
            <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} onPress={decrement}>
              <Ionicons name='remove-outline' size={18} color='black' />
            </TouchableOpacity>
            
            <Text className='font-bold text-base w-4 text-center'>{quantity}</Text>
            
            <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} onPress={increment}>
              <Ionicons name='add-outline' size={18} color='black' />
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </View>
  )
}