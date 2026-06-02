import {
  DEFAULT_ONBOARDING_STATE,
  WISH_OPTIONS,
  type OnboardingState,
} from "../types/onboarding";
import { isOnboardingStep, isWeightUnit } from "./onboarding";

export const STORAGE_KEY = "blockflow-onboarding";

const VALID_WISH_IDS = new Set(WISH_OPTIONS.map((option) => option.id));

function parseSelectedWish(value: unknown): string | null | "invalid" {
  if (value === null) return null;
  if (typeof value !== "string") return "invalid";
  return VALID_WISH_IDS.has(value) ? value : null;
}

function parseState(raw: unknown): OnboardingState | null {
  if (!raw || typeof raw !== "object") return null;

  const data = raw as Record<string, unknown>;

  if (!isOnboardingStep(data.step)) return null;
  if (typeof data.weight !== "string") return null;
  if (!isWeightUnit(data.unit)) return null;

  const selectedWish = parseSelectedWish(data.selectedWish);
  if (selectedWish === "invalid") return null;

  return {
    step: data.step,
    selectedWish,
    weight: data.weight,
    unit: data.unit,
  };
}

export function loadState(): OnboardingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ONBOARDING_STATE };

    const parsed = parseState(JSON.parse(raw));
    return parsed ?? { ...DEFAULT_ONBOARDING_STATE };
  } catch {
    return { ...DEFAULT_ONBOARDING_STATE };
  }
}

export function saveState(state: OnboardingState): void {
  const payload: OnboardingState = {
    step: state.step,
    selectedWish: state.selectedWish,
    weight: state.weight,
    unit: state.unit,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function clearStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}
