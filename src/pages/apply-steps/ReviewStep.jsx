export default function ReviewStep({ formData, goToStep }) {
  return (
    <div className="review-step">
      <h2 className="step-title">Review Your Application</h2>

      <div className="review-section">
        <div className="review-section-header">
          <label className="review-label">Contact Info</label>
          <button className="review-edit" onClick={() => goToStep(3)}>Edit</button>
        </div>
        <div className="review-detail">
          <strong>{formData.name}</strong>
          <span className="review-detail-sub">{formData.email}</span>
        </div>
      </div>

      <hr className="step-divider" />

      <div className="review-section">
        <div className="review-section-header">
          <label className="review-label">Social Accounts</label>
          <button className="review-edit" onClick={() => goToStep(4)}>Edit</button>
        </div>
        <div className="platform-chips">
          {formData.platforms.map((p) => (
            <span key={p} className="platform-chip">{p}</span>
          ))}
        </div>
        <div className="review-handles">
          {formData.platforms.map((p) => (
            <div className="review-handle-row" key={p}>
              <span className="review-handle-platform">{p}</span>
              <span className="review-handle-value">
                {formData.handles[p] || '—'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {formData.whyJoin && (
        <>
          <hr className="step-divider" />
          <div className="review-section">
            <div className="review-section-header">
              <label className="review-label">Why Join</label>
              <button className="review-edit" onClick={() => goToStep(3)}>Edit</button>
            </div>
            <p className="review-why">{formData.whyJoin}</p>
          </div>
        </>
      )}

      <hr className="step-divider" />

      <p className="review-note">
        We review applications within 24–48 hours. No minimum follower count required.
      </p>
    </div>
  );
}
