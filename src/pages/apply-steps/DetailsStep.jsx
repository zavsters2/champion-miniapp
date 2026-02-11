export default function DetailsStep({ formData, setFormData }) {
  const update = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="details-step">
      <h2 className="step-title">About You</h2>
      <p className="step-subtitle">
        We'll use this to set up your Champion account
      </p>

      <div className="field">
        <label className="field-label">
          Full Name <span className="field-required">*</span>
        </label>
        <input
          className="field-input"
          type="text"
          placeholder="Your name"
          value={formData.name}
          onChange={(e) => update('name', e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label">
          Email <span className="field-required">*</span>
        </label>
        <input
          className="field-input"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => update('email', e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label">
          Why do you want to join? (optional)
        </label>
        <textarea
          className="field-textarea"
          placeholder="Tell us a bit about yourself and what you create..."
          value={formData.whyJoin}
          onChange={(e) => update('whyJoin', e.target.value)}
        />
      </div>
    </div>
  );
}
