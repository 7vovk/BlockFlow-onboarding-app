import type { ChangeEvent } from "react";
import type { WeightUnit } from "../../types/onboarding";
import { isWeightInputAllowed } from "../../utils/onboarding";
import {
  WEIGHT_RANGES,
  getWeightRangeText,
  hasWeightError,
  isValidWeight,
} from "../../utils/weight";
import { ContinueButton } from "./ContinueButton";
import { UnitToggle } from "./UnitToggle";

interface StepWeightProps {
  weight: string;
  unit: WeightUnit;
  onWeightChange: (value: string) => void;
  onUnitChange: (unit: WeightUnit) => void;
  onContinue: () => void;
}

export function StepWeight({
  weight,
  unit,
  onWeightChange,
  onUnitChange,
  onContinue,
}: StepWeightProps) {
  const isValid = isValidWeight(weight, unit);
  const showError = hasWeightError(weight, unit);
  const { min, max } = WEIGHT_RANGES[unit];

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;

    if (isWeightInputAllowed(value)) {
      onWeightChange(value);
    }
  };

  return (
    <div className="step step-weight">
      <div className="step__content">
        <h1 className="step__title">
          What is your <span className="step__title-accent">goal</span> weight?
        </h1>

        <UnitToggle unit={unit} onChange={onUnitChange} />

        <div className="weight-input">
          <div className="weight-input__group">
            <div
              className={`weight-input__field${showError && " weight-input__field--error"}`}
            >
              <input
                type="text"
                inputMode="numeric"
                className="weight-input__control"
                value={weight}
                onChange={handleChange}
                placeholder="Weight"
                size={weight.length > 0 ? Math.max(weight.length, 1) : 6}
                aria-label="Goal weight"
                aria-invalid={showError}
              />
              <span className="weight-input__unit">{unit}</span>
            </div>
            <div className="weight-input__underline" />
          </div>
          <p
            className={[
              "weight-input__hint",
              showError && "weight-input__hint--error",
              !isValid && " weight-input__hint_placeholder"
            ]
              .filter(Boolean)
              .join(" ")}
            aria-label={getWeightRangeText(unit)}
          >
            Please enter a value between{" "}
            <span className="weight-input__hint-value">
              {min} {unit}
            </span>{" "}
            and{" "}
            <span className="weight-input__hint-value">
              {max} {unit}
            </span>
          </p>
        </div>

        {isValid && (
          <div className="goal-info">
            <div className="goal-info__header">
              <span className="goal-info__icon" aria-hidden="true">
                ⚖️
              </span>
              <strong>Goal: Lose 5% of your weight</strong>
            </div>
            <p className="goal-info__description">
              Even small, steady changes can make a meaningful difference.
              <br />
              We&apos;ll support you with a balanced plan to help you feel
              lighter, healthier, and more confident over time.
            </p>
          </div>
        )}
      </div>

      <div className="step__footer">
        <ContinueButton disabled={!isValid} onClick={onContinue} />
      </div>
    </div>
  );
}
