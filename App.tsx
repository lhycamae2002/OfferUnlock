import React from "react";
import { WizardProvider } from "./src/context/WizardContext";
import { AuthProvider } from "./src/context/AuthContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <AuthProvider>
      <WizardProvider>
        <AppNavigator />
      </WizardProvider>
    </AuthProvider>
  );
}