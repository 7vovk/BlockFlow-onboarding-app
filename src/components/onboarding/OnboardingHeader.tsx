import type { OnboardingStep } from '../../types/onboarding'
import { ProgressBar } from './ProgressBar'

interface OnboardingHeaderProps {
  step: OnboardingStep
  onBack: () => void
}

export function OnboardingHeader({ step, onBack }: OnboardingHeaderProps) {
  const canGoBack = step > 1

  return (
    <header className="onboarding-header">
      {canGoBack && (
        <button
          type="button"
          className="onboarding-header__back"
          onClick={onBack}
          aria-label="Go back"
        >
          <svg
            className="onboarding-header__back-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      <ProgressBar step={step} />
    </header>
  )
}
