import AsyncStorage from "@react-native-async-storage/async-storage";

export type WizardDraft = {
  step: number; // 1, 2, 3
  data: {
    step1?: any;
    step2?: any;
    step3?: any;
  };
};

const WIZARD_DRAFT_KEY = "WIZARD_DRAFT";

export const saveWizardDraft = async (draft: WizardDraft) => {
  await AsyncStorage.setItem(WIZARD_DRAFT_KEY, JSON.stringify(draft));
};

export const loadWizardDraft = async (): Promise<WizardDraft | null> => {
  const value = await AsyncStorage.getItem(WIZARD_DRAFT_KEY);
  return value ? JSON.parse(value) : null;
};

export const clearWizardDraft = async () => {
  await AsyncStorage.removeItem(WIZARD_DRAFT_KEY);
};