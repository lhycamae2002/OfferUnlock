import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  saveWizardDraft,
  loadWizardDraft,
  clearWizardDraft,
} from "../utils/wizardDraft";

// ✅ border colors
export const BORDER_COLOR = "#ccc";
export const BORDER_COLOR_ACTIVE = "#b4a51d";

type WizardContextType = {
  step: number;
  data: any;
  goToStep: (step: number) => void;
  updateData: (stepKey: string, values: any) => void;
  resetWizard: () => Promise<void>;
};

const WizardContext = createContext<WizardContextType>(null as any);

export const WizardProvider = ({ children }: { children: React.ReactNode }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});

  // ✅ Restore wizard draft on app launch
  useEffect(() => {
    (async () => {
      const draft = await loadWizardDraft();
      if (draft) {
        setStep(draft.step);
        setData(draft.data);
      }
    })();
  }, []);

  // ✅ Persist wizard draft on change
  useEffect(() => {
    saveWizardDraft({ step, data });
  }, [step, data]);

  const goToStep = useCallback((nextStep: number) => {
    setStep(nextStep);
  }, []);

  const updateData = useCallback((stepKey: string, values: any) => {
    setData((prev: any) => ({
      ...prev,
      [stepKey]: values,
    }));
  }, []);

  const resetWizard = useCallback(async () => {
    setStep(1);
    setData({});
    await clearWizardDraft();
  }, []);

  return (
    <WizardContext.Provider
      value={{ step, data, goToStep, updateData, resetWizard }}
    >
      {children}
    </WizardContext.Provider>
  );
};

export const useWizard = () => useContext(WizardContext);