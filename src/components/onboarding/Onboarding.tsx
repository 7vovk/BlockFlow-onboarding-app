import { useOnboardingState } from '../../hooks/useOnboardingState'
import '../../styles/onboarding.css'
import { OnboardingHeader } from './OnboardingHeader'
import { StepLoading } from './StepLoading'
import { StepWeight } from './StepWeight'
import { StepWish } from './StepWish'

export function Onboarding() {
  const { state, setSelectedWish, setWeight, setUnit, goNext, goBack, reset } =
    useOnboardingState()

  const renderStep = () => {
    switch (state.step) {
      case 1:
        return (
          <StepWish
            selectedWish={state.selectedWish}
            onSelect={setSelectedWish}
          />
        )
      case 2:
        return (
          <StepWeight
            weight={state.weight}
            unit={state.unit}
            onWeightChange={setWeight}
            onUnitChange={setUnit}
            onContinue={() => goNext()}
          />
        )
      case 3:
        return <StepLoading onReset={reset} />
    }
  }

  return (
    <div className="onboarding">
      <OnboardingHeader step={state.step} onBack={goBack} />
      <div className="onboarding__section">
        <div className="onboarding__body" key={state.step}>
          {renderStep()}
        </div>
      </div>
    </div>
  )
}
