import { WISH_OPTIONS } from "../../types/onboarding";
import { OptionCard } from "./OptionCard";

interface StepWishProps {
  selectedWish: string | null;
  onSelect: (wishId: string) => void;
}

export function StepWish({ selectedWish, onSelect }: StepWishProps) {
  return (
    <div className="step step-wish">
      <div className="step__content">
        <h1 className="step__title">What is your main wish?</h1>
        <div className="step-wish__options">
          {WISH_OPTIONS.map((option) => (
            <OptionCard
              key={option.id}
              emoji={option.emoji}
              label={option.label}
              selected={selectedWish === option.id}
              onSelect={() => onSelect(option.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
