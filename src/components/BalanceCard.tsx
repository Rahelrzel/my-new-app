import { View, Text } from 'react-native';
import React from 'react';

type BalanceCardProps = {
  balance: number;
};

export default function BalanceCard({ balance }: BalanceCardProps) {
  return (
    <View>
      <Text>BalanceCard</Text>
      <Text>{balance}</Text>
    </View>
  );
}
