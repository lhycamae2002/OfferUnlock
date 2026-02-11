import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Text, TextInput, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useWizard, BORDER_COLOR, BORDER_COLOR_ACTIVE } from "../context/WizardContext";
import { PrimaryButton } from "../components/PrimaryButton";
import { WizardHeader } from "../components/WizardHeader";

const FOOTER_HEIGHT = 72;

type ActiveField = "preference" | null;

export default function WizardStep3({ navigation }: any) {
  const { data, updateData } = useWizard();
  const [preference, setPreference] = useState(data.step3 ?? "");

  // ✅ focus state
  const [activeField, setActiveField] = useState<ActiveField>(null);

  useEffect(() => {
    setPreference(data.step3 ?? "");
  }, [data.step3]);

  const isFormValid = useMemo(() => preference.length > 5, [preference]);

  const submit = useCallback(() => {
    if (!isFormValid) return;
    updateData("step3", preference);
    navigation.replace("Result");
  }, [isFormValid, preference, updateData, navigation]);

  return (
    <SafeAreaView style={styles.safe}>
      <WizardHeader step={3} onBack={() => navigation.replace("Wizard2")} />

      {/* ✅ CONTENT */}
      <View style={styles.content}>
        <Text style={styles.title}>Your Preferences</Text>

        <TextInput
          value={preference}
          onChangeText={(text) => {setPreference(text);updateData("step3", text);}}
          onBlur={() => { setActiveField(null);}}
          placeholder="Tell us what you are looking for..."
          multiline
          textAlignVertical="top"
          style={[
            styles.textArea,
            { borderColor: activeField === "preference" ? BORDER_COLOR_ACTIVE : BORDER_COLOR},
          ]}
          onFocus={() => setActiveField("preference")}
        />
      </View>

      {/* ✅ FIXED FOOTER */}
      <View style={styles.footer}>
        <PrimaryButton
          title="Unlock Offer"
          onPress={submit}
          disabled={!isFormValid}
        />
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