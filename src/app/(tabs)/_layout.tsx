import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
      <Tabs.Screen 
        name="index" 
        options={{ title: 'Home' }} 
      />
      <Tabs.Screen 
        name="transactions" 
        options={{ title: 'Transactions' }} 
      />
       <Tabs.Screen 
        name="insights" 
        options={{ title: 'Insights' }} 
      />
       <Tabs.Screen 
        name="profile" 
        options={{ title: 'profile' }} 
      />
    </Tabs>
  );
}