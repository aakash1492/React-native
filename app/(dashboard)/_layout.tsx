import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const DashboardLayout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="books" options={{ title: 'Books', tabBarIcon: ({ focused }) => (
        <Ionicons name= {focused ? "book" : "book-outline"} size={24} />
      ) }} />
      <Tabs.Screen name="create" options={{ title: 'Create', tabBarIcon: ({ focused }) => (
        <Ionicons name= {focused ? "create" : "create-outline"} size={24} />
      ) }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ focused }) => (
        <Ionicons name= {focused ? "person" : "person-outline"} size={24} />
      ) }} />
    </Tabs>
  )
}

export default DashboardLayout