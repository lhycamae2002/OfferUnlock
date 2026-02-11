import React from "react";
import { View, StyleSheet, Pressable, Text } from "react-native";
import { ProgressBar } from "./ProgressBar";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  step: number;
  onBack?: () => void;
};

export const WizardHeader = ({ step, onBack }: Props) => {
  const isBackEnabled = step > 1 && Boolean(onBack);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onBack}
        disabled={!isBackEnabled}
        style={({ pressed }) => [
          styles.backButton,
          !isBackEnabled && styles.backDisabled,
          pressed && isBackEnabled && styles.backPressed,
        ]}
      >
      <Ionicons name="arrow-back-circle" size={40} 
        color={isBackEnabled ? "#4CAF50" : "#caccc9"} />
      </Pressable>

      <View style={styles.progressWrapper}>
        <ProgressBar step={step} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,

    // ✅ transparent header
    backgroundColor: "transparent",
  },

  backButton: {
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },

  backDisabled: {
    opacity: 0.25,
  },

  backPressed: {
    opacity: 0.6,
  },

  progressWrapper: {
    flex: 1,
    marginLeft: 8,
  },
});