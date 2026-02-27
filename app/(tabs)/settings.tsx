import { View, Text, TextInput, Pressable, Alert, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link, useRouter } from 'expo-router'

export default function Index() {
  const router = useRouter()
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const handleSignup = async()=>{
    if(!email || !password) return Alert.alert('Failed','Please fill all the fields')
  }
  return (
    <SafeAreaView edges={['top','bottom']} className='justify-center items-center flex-1' >
      <View className='w-full' >


    <View className=' mx-4' >
      <Text className='fon-extrabold text-4xl'>Welcome Back </Text>
      <Text>Sign in to Continue </Text>
<View className='  gap-4 py-5'>

      <TextInput placeholder='Enter email....' className='placeholder:text-black border py-3 rounded-xl px-4' autoComplete='email' keyboardType='email-address'
      onChangeText={setEmail}/>
      <TextInput placeholder='Enter password....' className='placeholder:text-black border py-3 rounded-xl px-4' autoComplete='email' secureTextEntry
      onChangeText={setPassword}/>
</View>
      </View>
      <TouchableOpacity onPress={handleSignup}>
        <Text className='text-center text-white bg-zinc-900 py-4 mx-4  rounded-full px-4 '>Sign In</Text>
      </TouchableOpacity>
      <Link href='/(tabs)/index' >
        <Text className='text-center  '>Don't have an account?</Text>
      </Link>
    </View>
    </SafeAreaView>
  )
}