import type { OnboardingStep, WeightUnit } from "../types/onboarding";

export function isOnboardingStep(value: unknown): value is OnboardingStep {
  return value === 1 || value === 2 || value === 3;
}

export function isWeightUnit(value: unknown): value is WeightUnit {
  return value === "kg" || value === "lbs";
}

export function isWeightInputAllowed(value: string): boolean {
  return value === "" || /^\d+$/.test(value);
}

export function getNextStep(step: OnboardingStep): OnboardingStep | null {
  if (step === 3) return null;
  return (step + 1) as OnboardingStep;
}

export function getPreviousStep(step: OnboardingStep): OnboardingStep | null {
  if (step === 1) return null;
  return (step - 1) as OnboardingStep;
}
