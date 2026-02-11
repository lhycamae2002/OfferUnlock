import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, Alert, StyleSheet, ActivityIndicator, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PrimaryButton } from "../components/PrimaryButton";
import { isValidEmail, isValidPassword } from "../utils/validation";
import { login } from "../api/auth";
import { BORDER_COLOR, BORDER_COLOR_ACTIVE } from "../context/WizardContext";

type ActiveField = "email" | "password" | null;

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ focus state
  const [activeField, setActiveField] = useState<ActiveField>(null);

  const errorOpacity = React.useRef(new Animated.Value(error ? 1 : 0)).current;

  const { isValid: isFormValid, message: validationMessage } = useMemo(() => {
    if (email.length === 0 || password.length === 0) {
      return { isValid: false, message: "" };
    }

    if (!isValidEmail(email)) {
      return { isValid: false, message: "Please enter a valid email address." };
    }

    return { isValid: true, message: "" };
  }, [email, password]);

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

  const handleLogin = async () => {
    if (!isFormValid) return;

    try {
      setLoading(true);
      setError(null);

      await login({ email, password });

      navigation.replace("Wizard1", { TickerMessage: "Login successful!" });
    } catch (e) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }    
  };  

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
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
        placeholder="Password"
        secureTextEntry
        value={password}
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
        title="Login"
        onPress={handleLogin}
        disabled={!isFormValid}
      />

      <Text onPress={() => navigation.navigate("Signup")} style={styles.link}>
        No account? Sign Up
      </Text>

      <View style={styles.errorContainer}>
        <Animated.Text
          testID="login-error"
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
  link: { marginTop: 20, textAlign: "center", color: "#007AFF" },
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