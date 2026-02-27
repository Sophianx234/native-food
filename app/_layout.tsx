import '../global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Slot, Stack } from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name='(tabs)'/>
      </Stack>
      
    </SafeAreaProvider>
  );
}
