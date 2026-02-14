import { LEVELS } from '../../data/mock';

const TIER_PERKS = {
  Starter: ['$5 per qualifying post', 'Access to open campaigns', 'Community support'],
  Rising: ['$8 per qualifying post', 'Priority campaign access', 'Monthly bonus pool'],
  Proven: ['$12 per qualifying post', 'Premium campaigns', 'Early AI feature access'],
  Elite: ['$15 per qualifying post', 'Exclusive campaigns', 'VIP support & events'],
};

const TIER_ICONS = {
  Starter: '\u{1F331}',
  Rising: '\u{1F525}',
  Proven: '\u{1F48E}',
  Elite: '\u{1F451}',
};

export default function TiersStep() {
  return (
    <div className="tiers-step">
      <h2 className="step-title tiers-title anim-fade" style={{ animationDelay: '0.1s' }}>
        Your Champion Journey
      </h2>
      <p className="step-subtitle anim-fade" style={{ animationDelay: '0.2s' }}>
        Level up by creating great content. Each tier unlocks better rewards.
      </p>

      <div className="tiers-journey">
        {LEVELS.map((lvl, i) => (
          <div
            className={`tj-node anim-fade ${i === 0 ? 'tj-node--active' : ''}`}
            key={lvl.name}
            style={{ animationDelay: `${0.3 + i * 0.12}s` }}
          >
            {i < LEVELS.length - 1 && <div className="tj-connector" />}

            <div className="tj-badge" style={{ background: lvl.color, boxShadow: `0 0 20px ${lvl.color}44` }}>
              <span className="tj-badge-icon">{TIER_ICONS[lvl.name]}</span>
            </div>

            <div className="tj-info">
              <div className="tj-info-header">
                <strong className="tj-name">{lvl.name}</strong>
                {i === 0 && <span className="tj-you-badge">YOU ARE HERE</span>}
              </div>
              <span className="tj-rate" style={{ color: lvl.color }}>${lvl.baseRate}/post</span>
              <div className="tj-perks">
                {TIER_PERKS[lvl.name].map((perk) => (
                  <span className="tj-perk" key={perk}>
                    <span className="tj-perk-dot" style={{ background: lvl.color }} />
                    {perk}
                  </span>
                ))}
              </div>
              {lvl.minPoints > 0 && (
                <span className="tj-unlock">{lvl.minPoints} points to unlock</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="tiers-motivate anim-fade" style={{ animationDelay: '0.9s' }}>
        <span className="tiers-motivate-icon">{TIER_ICONS.Starter}</span>
        <div>
          <strong className="tiers-motivate-title">
            You're starting as a Starter
          </strong>
          <span className="tiers-motivate-sub">
            Post your first creation to start earning points. 100 points unlocks Rising!
          </span>
        </div>
      </div>
    </div>
  );
}
