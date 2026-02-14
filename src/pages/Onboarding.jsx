import { useState } from 'react';
import { Button, ButtonVariants, ButtonSizeLG } from '@picsart/design-system/components/Button';
import { Progress, ProgressVariants } from '@picsart/design-system/components/Progress';
import { Text, TextElementTypes } from '@picsart/design-system/components/Text';
import EligibilityStep from './onboarding-steps/EligibilityStep';
import RulesStep from './onboarding-steps/RulesStep';
import TiersStep from './onboarding-steps/TiersStep';
import './Apply.css';
import './Onboarding.css';

const STEPS = [
  { id: 'eligibility', component: EligibilityStep, label: 'Continue' },
  { id: 'rules', component: RulesStep, label: 'I Accept & Continue' },
  { id: 'tiers', component: TiersStep, label: 'Go to Dashboard' },
];

function validateStep(step, agreed) {
  switch (step) {
    case 0:
      return true;
    case 1:
      return agreed;
    case 2:
      return true;
    default:
      return false;
  }
}

function getValidationHint(step, agreed) {
  if (step === 1 && !agreed) return 'You must accept the guidelines to continue';
  return '';
}

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState('forward');
  const [agreed, setAgreed] = useState(false);
  const [closing, setClosing] = useState(false);

  const progressPercent = ((step + 1) / STEPS.length) * 100;
  const canProceed = validateStep(step, agreed);
  const hint = getValidationHint(step, agreed);
  const isLast = step === STEPS.length - 1;

  const goNext = () => {
    if (!canProceed) return;
    if (isLast) {
      setClosing(true);
      setTimeout(onComplete, 300);
      return;
    }
    setDirection('forward');
    setStep((s) => s + 1);
  };

  const goBack = () => {
    setDirection('backward');
    setStep((s) => Math.max(s - 1, 0));
  };

  const StepComponent = STEPS[step].component;

  return (
    <div className={`onboarding-overlay ${closing ? 'onboarding-overlay--closing' : ''}`}>
      <div className={`onboarding-modal ${closing ? 'onboarding-modal--closing' : ''}`}>
        <div className="wizard-progress">
          <Progress variant={ProgressVariants.Linear} percent={progressPercent} isFullWidth />
          <Text elementType={TextElementTypes.Span} className="wizard-step-label">
            Step {step + 1} of {STEPS.length}
          </Text>
        </div>

        <div className={`wizard-content wizard-slide-${direction}`} key={step}>
          <StepComponent agreed={agreed} setAgreed={setAgreed} />
        </div>

        <div className="wizard-nav">
          {hint && (
            <Text elementType={TextElementTypes.Span} className="wizard-hint">
              {hint}
            </Text>
          )}
          <div className="wizard-nav-buttons">
            {step > 0 && (
              <Button variant={ButtonVariants.Outline} size={ButtonSizeLG} onClick={goBack}>
                Back
              </Button>
            )}
            <Button
              variant={ButtonVariants.Filled}
              size={ButtonSizeLG}
              isFullWidth
              isDisabled={!canProceed}
              onClick={goNext}
            >
              {STEPS[step].label}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
