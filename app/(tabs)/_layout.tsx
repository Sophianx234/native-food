import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import FontAwesome from '@expo/vector-icons/FontAwesome'
import { TabBarIcon } from '@/components/TabBarIcon'
import { Ionicons } from '@expo/vector-icons'

export default function _layout() {
  return (
    <Tabs screenOptions={{headerShown:false, tabBarStyle:{ margin: 20, borderRadius:120, paddingTop:14} }}  >
      <Tabs.Screen name="index"  options={{
        headerTintColor: 'black',
        title: 'Home',
        tabBarIcon: ({color, size})=><Ionicons name='home' size={size}  color={color}/>,
      }} />
      <Tabs.Screen name="settings" options={{
        title: 'Settings',
        tabBarIcon: ({color,size})=><Ionicons name='settings' size={size}  color={color}/>,
        
      }} />
    </Tabs>
  )
}