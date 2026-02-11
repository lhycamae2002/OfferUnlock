import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet } from "react-native";

export const ProgressBar = ({ step }: { step: number }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: step / 3,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [step]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.fill, { width }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 15,
    backgroundColor: "#caccc9",
    borderRadius: 6,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: 6,
  },
});