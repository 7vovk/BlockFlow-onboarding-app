interface OptionCardProps {
  emoji: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export function OptionCard({
  emoji,
  label,
  selected,
  onSelect,
}: OptionCardProps) {
  return (
    <button
      type="button"
      className={`option-card${selected ? " option-card--selected" : ""}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="option-card__emoji">{emoji}</span>
      <span className="option-card__label">{label}</span>
    </button>
  );
}
