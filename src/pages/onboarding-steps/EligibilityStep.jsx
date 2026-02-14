import { useState, useEffect, useRef } from 'react';
import { Text, TextElementTypes } from '@picsart/design-system/components/Text';

const CRITERIA = [
  { id: 'active', label: 'Active Picsart account', detail: 'Account age 30+ days' },
  { id: 'posts', label: 'Recent posting activity', detail: '5+ creations in the last 3 months' },
  { id: 'violations', label: 'Community guidelines', detail: 'No active violations on record' },
  { id: 'profile', label: 'Complete profile', detail: 'Avatar and bio are filled in' },
];

const CHECK_DELAY = 700;
const CHECK_DURATION = 500;

export default function EligibilityStep() {
  const [checked, setChecked] = useState(new Set());
  const [checking, setChecking] = useState(null);
  const timers = useRef([]);

  useEffect(() => {
    CRITERIA.forEach((c, i) => {
      const startDelay = i * (CHECK_DELAY + CHECK_DURATION) + 400;

      const t1 = setTimeout(() => {
        setChecking(c.id);
      }, startDelay);

      const t2 = setTimeout(() => {
        setChecking(null);
        setChecked((prev) => new Set([...prev, c.id]));
      }, startDelay + CHECK_DURATION);

      timers.current.push(t1, t2);
    });

    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const allDone = checked.size === CRITERIA.length;

  return (
    <div className="elig-step">
      <div className="elig-shield anim-fade" style={{ animationDelay: '0.1s' }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>

      <Text elementType={TextElementTypes.H2} className="step-title anim-fade" style={{ animationDelay: '0.2s' }}>
        Checking Your Account
      </Text>
      <Text elementType={TextElementTypes.P} className="step-subtitle anim-fade" style={{ animationDelay: '0.3s' }}>
        We're verifying your Picsart account meets the program requirements.
      </Text>

      <div className="elig-list">
        {CRITERIA.map((c) => {
          const isPassed = checked.has(c.id);
          const isChecking = checking === c.id;
          const state = isPassed ? 'passed' : isChecking ? 'checking' : 'pending';

          return (
            <div className={`elig-item elig-item--${state}`} key={c.id}>
              <div className="elig-item-icon">
                {state === 'checking' && <span className="elig-spinner" />}
                {state === 'passed' && <span className="elig-check">&#10003;</span>}
                {state === 'pending' && <span className="elig-pending" />}
              </div>
              <div className="elig-item-text">
                <Text elementType={TextElementTypes.Strong} className="elig-item-label">{c.label}</Text>
                <Text elementType={TextElementTypes.Span} className="elig-item-detail">{c.detail}</Text>
              </div>
            </div>
          );
        })}
      </div>

      {allDone && (
        <div className="elig-success anim-fade">
          <span className="elig-success-icon">&#10003;</span>
          <div>
            <Text elementType={TextElementTypes.Strong}>You're eligible!</Text>
            <Text elementType={TextElementTypes.Span} className="elig-success-sub">
              Your Picsart account meets all program requirements.
            </Text>
          </div>
        </div>
      )}
    </div>
  );
}
