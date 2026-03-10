import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import AnimatedSplashScreen from "./src/screens/AnimatedSplashScreen";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <AnimatedSplashScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#070F2B"
  }
});
