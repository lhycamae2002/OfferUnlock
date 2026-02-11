import React from "react";
import { renderHook, act } from "@testing-library/react-native";
import { WizardProvider, useWizard } from "../context/WizardContext";
import {
  loadWizardDraft,
  clearWizardDraft,
} from "../utils/wizardDraft";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <WizardProvider>{children}</WizardProvider>
);

describe("WizardContext persistence", () => {
  afterEach(async () => {
    await clearWizardDraft();
  });

  it("saves and restores wizard draft via context", async () => {
    const { result } = renderHook(() => useWizard(), { wrapper });

    // ✅ Act: update wizard state
    await act(async () => {
      result.current.goToStep(2);
      result.current.updateData("step2", { answer: "yes" });
    });

    // ✅ Assert: draft persisted
    const draft = await loadWizardDraft();

    expect(draft).toEqual({
      step: 2,
      data: {
        step2: { answer: "yes" },
      },
    });
  });

  it("clears wizard draft via persistence utility", async () => {
    const { result } = renderHook(() => useWizard(), { wrapper });

    await act(async () => {
      result.current.goToStep(3);
    });

    await clearWizardDraft();

    const draft = await loadWizardDraft();
    expect(draft).toBeNull();
  });
});