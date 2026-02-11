import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  Text,
  TextInput,
  StyleSheet,
  View,
  Pressable,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DateTimePicker from "@react-native-community/datetimepicker";

import {
  useWizard,
  BORDER_COLOR,
  BORDER_COLOR_ACTIVE,
} from "../context/WizardContext";
import { PrimaryButton } from "../components/PrimaryButton";
import { WizardHeader } from "../components/WizardHeader";


const FOOTER_HEIGHT = 72;
type ActiveField = "name" | "birthday" | "gender" | null;

export default function WizardStep1({ navigation, route }: any) {
  const { goToStep, data, updateData } = useWizard();

  const [name, setName] = useState(data.step1?.name ?? "");
  const [gender, setGender] = useState(data.step1?.gender ?? "");
  const [birthday, setBirthday] = useState(data.step1?.birthday ?? "");

  const [activeField, setActiveField] = useState<ActiveField>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const birthdayDate = birthday
    ? new Date(birthday)
    : new Date(2000, 0, 1);

  const tickerMessage = route?.params?.TickerMessage ?? null;
  const [showTicker, setShowTicker] = useState(Boolean(tickerMessage));

  useEffect(() => {
    if (!tickerMessage) return;
    const t = setTimeout(() => setShowTicker(false), 2500);
    return () => clearTimeout(t);
  }, [tickerMessage]);

  const isFormValid = useMemo(
    () => name.length > 0 && birthday && gender,
    [name, birthday, gender]
  );

  const next = useCallback(() => {
    updateData("step1", { name, birthday, gender });
    goToStep(2);
    navigation.replace("Wizard2");
  }, [name, birthday, gender, updateData, goToStep, navigation]);

  const setGenderValue = (value: string) => {
    setGender(value);
    updateData("step1", { name, birthday, gender: value });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <WizardHeader step={1} />

      <View style={styles.content}>
        <Text style={styles.title}>Personal Info</Text>

        {/* ✅ Name */}
        <TextInput
          placeholder="Full Name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            updateData("step1", { name: text, birthday, gender });
          }}
          style={[
            styles.input,
            {
              borderColor:
                activeField === "name"
                  ? BORDER_COLOR_ACTIVE
                  : BORDER_COLOR,
            },
          ]}
          onPress={() => setActiveField("name")}
          onBlur={() => setActiveField(null)}
        />

        {/* ✅ Gender Radio Group */}
        <View
          style={[
            styles.radioGroup,
            {
              borderColor:
                activeField === "gender"
                  ? BORDER_COLOR_ACTIVE
                  : BORDER_COLOR,
            },
          ]}
        >
          <Text style={styles.radioLabel}>Gender</Text>

          {["male", "female"].map((value) => (
            <Pressable
              key={value}
              style={styles.radioRow}
              onPress={() => {
                setActiveField("gender");
                setGenderValue(value);
              }}
            >
              <View
                style={[
                  styles.radioOuter,
                  gender === value && styles.radioOuterActive,
                ]}
              >
                {gender === value && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* ✅ Birthday */}
        <Pressable
          style={[
            styles.input,
            {
              borderColor:
                activeField === "birthday"
                  ? BORDER_COLOR_ACTIVE
                  : BORDER_COLOR,
            },
          ]}
          onPress={() => {
            setShowDatePicker(true);
            setActiveField("birthday");
          }}
        >
        <Text style={{ color: birthday ? "#000" : "#999", fontSize: 16 }}>
            {birthday || "Select Birthday"}
          </Text>
        </Pressable>

        {showDatePicker && (
          <DateTimePicker
            value={birthdayDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            maximumDate={new Date()}
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);

              if (
                Platform.OS === "android" &&
                event.type === "dismissed"
              ) {
                return;
              }

              if (!selectedDate) return;

              const yyyy = selectedDate.getFullYear();
              const mm = String(
                selectedDate.getMonth() + 1
              ).padStart(2, "0");
              const dd = String(selectedDate.getDate()).padStart(2, "0");

              const newBirthday = `${yyyy}-${mm}-${dd}`;
              setBirthday(newBirthday);
              updateData("step1", {
                name,
                birthday: newBirthday,
                gender,
              });
            }}
          />
        )}

        
      </View>

      <View style={styles.footer}>
        <PrimaryButton
          title="Next"
          onPress={next}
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

  input: {
    borderWidth: 2,
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    height: 48,
    fontSize: 16,
  },

  radioGroup: {
    borderWidth: 2,
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    marginBottom: 24,
  },

  radioLabel: {
    fontSize: 14,
    marginBottom: 8,
    color: "#999",
  },

  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#999",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  radioOuterActive: {
    borderColor: BORDER_COLOR_ACTIVE,
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BORDER_COLOR_ACTIVE,
  },

  radioText: {
    fontSize: 16,
  },

  footer: {
    height: FOOTER_HEIGHT,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
});