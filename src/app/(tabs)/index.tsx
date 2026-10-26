import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BalanceCard from '@/components/BalanceCard';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Tracker</Text>
      <Text>Welcome to your updated Expense Tracker dashboard!</Text>
      <BalanceCard balance={100} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
});
