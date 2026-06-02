export type WeightUnit = "kg" | "lbs";

export type OnboardingStep = 1 | 2 | 3;

export interface OnboardingState {
  step: OnboardingStep;
  selectedWish: string | null;
  weight: string;
  unit: WeightUnit;
}

export interface WishOption {
  id: string;
  emoji: string;
  label: string;
}

export const WISH_OPTIONS: WishOption[] = [
  { id: "wish1", emoji: "😌", label: "wish1" },
  { id: "wish2", emoji: "😴", label: "wish2" },
  { id: "wish3", emoji: "⚖️", label: "wish3" },
  { id: "wish4", emoji: "💚", label: "wish4" },
  { id: "wish5", emoji: "😊", label: "wish5" },
];

export const STEP_PROGRESS: Record<OnboardingStep, number> = {
  1: 33,
  2: 66,
  3: 100,
};

export const DEFAULT_ONBOARDING_STATE: OnboardingState = {
  step: 1,
  selectedWish: null,
  weight: "",
  unit: "lbs",
};
