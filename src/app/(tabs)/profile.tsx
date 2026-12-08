import React from "react";
import { View, Text, StyleSheet } from "react-native";
import * as Application from "expo-application";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text>Package: {Application.applicationId}</Text>
      <Text>Env: {process.env.EXPO_PUBLIC_APP_ENV}</Text>
      <Text>API: {process.env.EXPO_PUBLIC_API_URL}</Text>
      <Text>Version label: P1</Text>
      <Text>this is an update for: {process.env.EXPO_PUBLIC_APP_ENV}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
});
