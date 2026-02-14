const RULES = [
  {
    icon: '\u{1F3A8}',
    title: 'Original content only',
    desc: 'All posts must be your own work created with Picsart AI tools. Re-uploads, reposts, or content made with other tools do not qualify for earnings.',
  },
  {
    icon: '#',
    title: 'Tag Picsart in every post',
    desc: 'Include @picsart or #MadeWithPicsart in your caption. Posts without proper tagging will not be counted toward your earnings.',
  },
  {
    icon: '\u{1F6E1}',
    title: 'No harmful or misleading content',
    desc: 'Content must not be offensive, deceptive, sexually explicit, or violate anyone\u2019s rights. AI-generated content must not impersonate real people without consent.',
  },
  {
    icon: '\u{1F6AB}',
    title: 'No fake engagement',
    desc: 'Artificially inflating views, likes, or comments through bots, engagement pods, or purchased followers will result in immediate removal.',
  },
  {
    icon: '\u26A0\uFE0F',
    title: 'Three-strike enforcement',
    desc: '1st offense: warning. 2nd offense: 30-day suspension with earnings withheld. 3rd offense: permanent removal from the Champion Program.',
  },
];

export default function RulesStep({ agreed, setAgreed }) {
  return (
    <div className="rules-step">
      <h2 className="step-title">
        Champion Program Guidelines
      </h2>
      <p className="step-subtitle">
        Please review the program rules before continuing. These help keep the community fair and safe for everyone.
      </p>

      <div className="rules-list">
        {RULES.map((r, i) => (
          <div className="rules-card anim-fade" key={r.title} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
            <div className="rules-card-icon">{r.icon}</div>
            <div className="rules-card-text">
              <strong>{r.title}</strong>
              <span className="rules-card-desc">{r.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <hr className="step-divider" />

      <label className="rules-agree">
        <input
          type="checkbox"
          className="rules-checkbox"
          checked={agreed}
          onChange={() => setAgreed(!agreed)}
        />
        <span className="rules-agree-text">
          I have read and agree to the Champion Program Guidelines
        </span>
      </label>
    </div>
  );
}
