import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export const PrimaryButton = ({ title, onPress, disabled }: Props) => {
  return (
    <TouchableOpacity
      testID="primary-button"
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  disabled: {
    backgroundColor: "#A0A0A0",
  },
  text: {
    color: "#fff",
    fontWeight: "600",
  },
});