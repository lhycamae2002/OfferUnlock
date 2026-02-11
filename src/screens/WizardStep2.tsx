import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Text, TextInput, StyleSheet, View, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useWizard, BORDER_COLOR, BORDER_COLOR_ACTIVE } from "../context/WizardContext";
import { PrimaryButton } from "../components/PrimaryButton";
import { WizardHeader } from "../components/WizardHeader";

const FOOTER_HEIGHT = 72;

type ActiveField = "details" | null;

export default function WizardStep2({ navigation }: any) {
  const { goToStep, data, updateData } = useWizard();
  const [details, setDetails] = useState(data.step2 ?? "");

  // ✅ focus state
  const [activeField, setActiveField] = useState<ActiveField>(null);

  useEffect(() => {
    setDetails(data.step2 ?? "");
  }, [data.step2]);

  const isFormValid = useMemo(() => details.length > 5, [details]);

  const next = useCallback(() => {
    updateData("step2", details);
    goToStep(3);
    navigation.replace("Wizard3");
  }, [details, updateData, goToStep, navigation]);

  return (
    <SafeAreaView style={styles.safe}>
      <WizardHeader step={2} onBack={() => navigation.replace("Wizard1")} />

      {/* ✅ CONTENT */}
      <View style={styles.content}>
        <Text style={styles.title}>Income & Details</Text>

        <TextInput
          value={details}
          onChangeText={(text) => {setDetails(text); updateData("step2", text);}}
          placeholder="Describe your income, job, or financial situation..."
          multiline
          textAlignVertical="top"
          style={[
            styles.textArea,
            {
              borderColor: activeField === "details" ? BORDER_COLOR_ACTIVE : BORDER_COLOR,              
            },
          ]}
          onFocus={() => setActiveField("details")}
          onBlur={() => { setActiveField(null);}}
        />
      </View>

      {/* ✅ FIXED FOOTER */}
      <View style={styles.footer}>
        <PrimaryButton title="Next" onPress={next} disabled={!isFormValid} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  content: {
    flex: 1,
    padding: 24,
  },

  title: {
    fontSize: 22,
    marginBottom: 16,
  },

  textArea: {
    borderWidth: 2,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    height: 120,
    fontSize: 16,
  },

  footer: {
    height: FOOTER_HEIGHT,
    paddingHorizontal: 24,
    paddingVertical: 12,

    // ✅ transparent footer
    backgroundColor: "transparent",
  },
});