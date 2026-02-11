import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, Alert, StyleSheet, ActivityIndicator, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PrimaryButton } from "../components/PrimaryButton";
import {
  isValidEmail,
  isValidPassword,
  isValidPhone,
} from "../utils/validation";
import { signup } from "../api/auth";
import { BORDER_COLOR, BORDER_COLOR_ACTIVE } from "../context/WizardContext";

type ActiveField = "email" | "phone" | "password" | null;

export default function SignupScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ focus state
  const [activeField, setActiveField] = useState<ActiveField>(null);

  const errorOpacity = React.useRef(new Animated.Value(error ? 1 : 0)).current;

  const { isValid: isFormValid, message: validationMessage } = useMemo(() => {
    if (email.length === 0 || phone.length === 0 || password.length === 0) {
      return { isValid: false, message: "" };
    }

    if (!isValidEmail(email)) {
      return { isValid: false, message: "Please enter a valid email address." };
    }

    if (!isValidPhone(phone)) {
      return { isValid: false, message: "Please enter a valid phone number." };
    }

    if (!isValidPassword(password)) {
      return { isValid: false, message: "Password must be at least 6 characters." };
    }

    return { isValid: true, message: "" };
  }, [email, phone, password]);

  useEffect(() => {
    setError(validationMessage || null);
  }, [validationMessage]);

  useEffect(() => {
    Animated.timing(errorOpacity, {
      toValue: error ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [error, errorOpacity]);

  const handleSignup = async () => {
    if (!isFormValid) return;
    try {
      setLoading(true);
      setError(null);

      await signup({
        email,
        phone,
        password,
      });

      navigation.replace("Wizard1", { TickerMessage: "Signup successful!" });
    } catch (e) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        placeholder="Email"
        value={email}
        autoCapitalize="none"
        keyboardType="email-address"
        onChangeText={setEmail}
        style={[
          styles.input,
          {
            borderColor:
              activeField === "email"
                ? BORDER_COLOR_ACTIVE
                : BORDER_COLOR,
          },            
        ]}
        onFocus={() => setActiveField("email")}
        onBlur={() => setActiveField(null)}
      />

      <TextInput
        placeholder="Phone Number"
        value={phone}
        keyboardType="phone-pad"
        onChangeText={setPhone}
        style={[
          styles.input,
          {
            borderColor:
              activeField === "phone"
                ? BORDER_COLOR_ACTIVE
                : BORDER_COLOR,
          },            
        ]}
        onFocus={() => setActiveField("phone")}
        onBlur={() => setActiveField(null)}
      />

      <TextInput
        placeholder="Password"
        value={password}
        secureTextEntry={true}
        onChangeText={setPassword}
        style={[
          styles.input,
          {
            borderColor:
              activeField === "password"
                ? BORDER_COLOR_ACTIVE
                : BORDER_COLOR,
          },            
        ]}
        onFocus={() => setActiveField("password")}
        onBlur={() => setActiveField(null)}
      />

      <PrimaryButton
        title="Sign Up"
        onPress={handleSignup}
        disabled={!isFormValid}
      />

      <View style={styles.errorContainer}>
        <Animated.Text
          testID="signup-error"
          accessibilityLiveRegion="polite"
          style={[styles.error, { opacity: errorOpacity }]}
        >
          {error ?? " "}
        </Animated.Text>
      </View>

      {loading && (
        <View style={styles.loadingOverlay} testID="loading-overlay">
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 24 },
  input: {
    borderWidth: 2,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  error: { marginTop: 20, color: "red", textAlign: "center" },
  errorContainer: { minHeight: 20, justifyContent: "center" },
});