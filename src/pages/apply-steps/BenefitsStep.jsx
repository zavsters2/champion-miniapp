import { LEVELS } from '../../data/mock';

const PERKS = [
  { icon: '$', title: '$5–15 per post', desc: 'Base pay for every qualifying post' },
  { icon: '\u2191', title: 'View bonuses', desc: 'Up to $500 for viral content' },
  { icon: '\u2605', title: 'Early access', desc: 'Try new AI features 48–72h early' },
];

export default function BenefitsStep() {
  return (
    <div className="benefits-step">
      <h2 className="step-title">What You'll Earn</h2>

      <div className="benefits-perks">
        {PERKS.map((p) => (
          <div className="perk" key={p.title}>
            <div className="perk-icon">{p.icon}</div>
            <div>
              <strong>{p.title}</strong>
              <span className="perk-desc">{p.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <hr className="step-divider" />

      <h3 className="step-title">Level Up As You Grow</h3>
      <div className="tier-track">
        {LEVELS.map((lvl, i) => (
          <div className="tier-item" key={lvl.name}>
            <div className="tier-dot" style={{ background: lvl.color }} />
            {i < LEVELS.length - 1 && <div className="tier-line" />}
            <strong className="tier-name">{lvl.name}</strong>
            <span className="tier-rate">${lvl.baseRate}/post</span>
          </div>
        ))}
      </div>
    </div>
  );
}
