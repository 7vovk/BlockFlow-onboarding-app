import { useProgressAnimation } from "../../hooks/useProgressAnimation";
import { CircularProgress } from "./CircularProgress";
import { ContinueButton } from "./ContinueButton";
import { ReviewCard } from "./ReviewCard.tsx";

interface StepLoadingProps {
  onReset: () => void;
}

export function StepLoading({ onReset }: StepLoadingProps) {
  const progress = useProgressAnimation();
  const isComplete = progress === 100;

  return (
    <div className="step step-loading">
      <div className="step__content step-loading__content">
        <CircularProgress progress={progress} />

        <div className="step-loading__status">
          <h1 className="step-loading__title">
            Creating something good for you...
          </h1>
          <p className="step-loading__subtitle">
            This will only take a moment — your item is almost ready.
          </p>
        </div>

        <ReviewCard />

        {isComplete && (
          <div className="step-loading__reset">
            <ContinueButton onClick={onReset} label="Reset" />
          </div>
        )}
      </div>
    </div>
  );
}
