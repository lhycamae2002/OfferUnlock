import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useWizard } from "../context/WizardContext";

import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import WizardStep1 from "../screens/WizardStep1";
import WizardStep2 from "../screens/WizardStep2";
import WizardStep3 from "../screens/WizardStep3";
import ResultScreen from "../screens/ResultScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { step } = useWizard();

  const getInitialRoute = () => {
    if (step === 2) return "Wizard2";
    if (step === 3) return "Wizard3";
    return "Login";
  };
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={getInitialRoute()} screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />

        <Stack.Screen name="Wizard1" component={WizardStep1} />
        <Stack.Screen name="Wizard2" component={WizardStep2} />
        <Stack.Screen name="Wizard3" component={WizardStep3} />

        <Stack.Screen name="Result" component={ResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
