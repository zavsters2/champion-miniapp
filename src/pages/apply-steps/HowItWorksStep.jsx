const STEPS = [
  {
    num: '1',
    title: 'Create with AI Tools',
    desc: 'Use Picsart\'s AI features to create stunning photos, videos, and edits',
  },
  {
    num: '2',
    title: 'Share on Social',
    desc: 'Post to your favorite platforms and tag #picsart or mention @picsart',
  },
  {
    num: '3',
    title: 'Earn Money',
    desc: 'Get $5–15 per post plus bonuses based on views — up to $500',
  },
];

export default function HowItWorksStep() {
  return (
    <div className="hiw-step">
      <h2 className="step-title">How It Works</h2>
      <p className="step-subtitle">Three simple steps to start earning</p>
      <div className="hiw-cards">
        {STEPS.map((s) => (
          <div className="hiw-card" key={s.num}>
            <div className="hiw-num">{s.num}</div>
            <div className="hiw-card-text">
              <strong>{s.title}</strong>
              <span className="hiw-card-desc">{s.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
