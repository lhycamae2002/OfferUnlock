import React, { useEffect } from "react";
import { Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWizard } from "../context/WizardContext";

export default function ResultScreen() {
  const { resetWizard } = useWizard();

  useEffect(() => {
    resetWizard();
  }, [resetWizard]);
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🎉 Offer Unlocked!</Text>
      <Text>Your quote has been successfully received.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10 },
});