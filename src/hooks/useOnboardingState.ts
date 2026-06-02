import { useCallback, useEffect, useRef, useState } from "react";
import {
  DEFAULT_ONBOARDING_STATE,
  type OnboardingState,
  type WeightUnit,
} from "../types/onboarding";
import { getNextStep, getPreviousStep } from "../utils/onboarding";
import { clearStorage, loadState, saveState } from "../utils/storage";
import { convertWeight, isValidWeight } from "../utils/weight";

function canAdvance(state: OnboardingState): boolean {
  if (state.step === 1) return state.selectedWish !== null;
  if (state.step === 2) return isValidWeight(state.weight, state.unit);
  return false;
}

function advanceFrom(state: OnboardingState): OnboardingState {
  if (!canAdvance(state)) return state;

  const nextStep = getNextStep(state.step);
  if (!nextStep) return state;

  return { ...state, step: nextStep };
}

export function useOnboardingState() {
  const [state, setState] = useState<OnboardingState>(() => loadState());
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    saveState(state);
  }, [state]);

  const goNext = useCallback(() => {
    setState((prev) => advanceFrom(prev));
  }, []);

  const setSelectedWish = useCallback((selectedWish: string) => {
    setState((prev) => advanceFrom({ ...prev, selectedWish }));
  }, []);

  const setWeight = useCallback((weight: string) => {
    setState((prev) => ({ ...prev, weight }));
  }, []);

  const setUnit = useCallback((unit: WeightUnit) => {
    setState((prev) => {
      if (prev.unit === unit) return prev;

      return {
        ...prev,
        unit,
        weight: convertWeight(prev.weight, prev.unit, unit),
      };
    });
  }, []);

  const goBack = useCallback(() => {
    setState((prev) => {
      const previousStep = getPreviousStep(prev.step);
      if (!previousStep) return prev;

      return { ...prev, step: previousStep };
    });
  }, []);

  const reset = useCallback(() => {
    clearStorage();
    setState({ ...DEFAULT_ONBOARDING_STATE });
  }, []);

  return {
    state,
    setSelectedWish,
    setWeight,
    setUnit,
    goNext,
    goBack,
    reset,
  };
}
