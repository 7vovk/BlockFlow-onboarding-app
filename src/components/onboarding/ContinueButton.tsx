interface ContinueButtonProps {
  disabled?: boolean
  onClick: () => void
  label?: string
}

export function ContinueButton({
  disabled = false,
  onClick,
  label = 'Continue',
}: ContinueButtonProps) {
  return (
    <button
      type="button"
      className="continue-button"
      disabled={disabled}
      onClick={() => onClick()}
    >
      {label}
    </button>
  )
}
