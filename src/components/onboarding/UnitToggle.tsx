import type { WeightUnit } from "../../types/onboarding";

interface UnitToggleProps {
  unit: WeightUnit;
  onChange: (unit: WeightUnit) => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="unit-toggle" role="group" aria-label="Weight unit">
      <button
        type="button"
        className={`unit-toggle__option${unit === "lbs" ? " unit-toggle__option--active" : ""}`}
        onClick={() => onChange("lbs")}
        aria-pressed={unit === "lbs"}
      >
        lbs
      </button>
      <button
        type="button"
        className={`unit-toggle__option${unit === "kg" ? " unit-toggle__option--active" : ""}`}
        onClick={() => onChange("kg")}
        aria-pressed={unit === "kg"}
      >
        kg
      </button>
    </div>
  );
}
