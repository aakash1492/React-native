import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
    <StatusBar style="auto" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: 'blue' }, headerTintColor: 'white' }}>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Home',
          headerShown: true 
        }} 
      />
           <Stack.Screen 
        name="(dashboard)" 
        options={{ 
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="about" 
        options={{ 
          title: 'About',
          headerShown: true 
        }} 
      />
    </Stack>
    </>
  );
}

