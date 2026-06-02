import { STEP_PROGRESS, type OnboardingStep } from "../../types/onboarding";

interface ProgressBarProps {
  step: OnboardingStep;
}

export function ProgressBar({ step }: ProgressBarProps) {
  const progress = STEP_PROGRESS[step];

  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Step ${step} of 3`}
    >
      <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
    </div>
  );
}
