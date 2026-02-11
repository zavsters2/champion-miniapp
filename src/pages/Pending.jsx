import './Pending.css';

export default function Pending({ onApprove }) {
  return (
    <div className="pending-page">
      <div className="pending-icon">&#x23F3;</div>
      <h1 className="pending-title">
        Application Submitted!
      </h1>
      <p className="pending-text">
        We're reviewing your profile. You'll hear back within 24-48 hours.
        We check for content quality, authenticity, and basic activity — no follower
        minimums.
      </p>

      <div className="pending-checklist">
        <div className="check-item check-done">Profile reviewed</div>
        <div className="check-item check-active">Content quality check</div>
        <div className="check-item">Approval decision</div>
      </div>

      <div className="pending-progress">
        <div className="pending-progress-bar">
          <div className="pending-progress-fill" style={{ width: '55%' }} />
        </div>
      </div>

      <button className="pending-skip-btn" onClick={onApprove}>
        Skip to dashboard (demo)
      </button>
    </div>
  );
}
