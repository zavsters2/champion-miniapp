const PLATFORMS = [
  { id: 'TikTok', placeholder: '@username' },
  { id: 'Instagram', placeholder: '@username' },
  { id: 'YouTube', placeholder: '@channel or URL' },
  { id: 'Pinterest', placeholder: '@username' },
  { id: 'Twitter/X', placeholder: '@handle' },
];

export default function SocialsStep({ formData, setFormData }) {
  const setHandle = (id, value) => {
    setFormData((prev) => {
      const handles = { ...prev.handles, [id]: value };
      const platforms = PLATFORMS.map((p) => p.id).filter(
        (pid) => (handles[pid] || '').trim() !== '',
      );
      return { ...prev, handles, platforms };
    });
  };

  const filled = formData.platforms.length;

  return (
    <div className="socials-step">
      <h2 className="step-title">Your Social Accounts</h2>
      <p className="step-subtitle">
        Enter at least one handle so we know where to find you.
      </p>

      <div className="socials-fields">
        {PLATFORMS.map((p) => (
          <div className="field" key={p.id}>
            <label className="field-label">{p.id}</label>
            <input
              className="field-input"
              type="text"
              placeholder={p.placeholder}
              value={formData.handles[p.id] || ''}
              onChange={(e) => setHandle(p.id, e.target.value)}
            />
          </div>
        ))}
      </div>

      <span className={`platforms-hint ${filled > 0 ? 'platforms-hint--valid' : ''}`}>
        {filled > 0
          ? `${filled} platform${filled > 1 ? 's' : ''} added`
          : 'Fill in at least one'}
      </span>
    </div>
  );
}
