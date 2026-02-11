import { MOCK_LEADERBOARD } from '../data/mock';
import './Leaderboard.css';

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

export default function Leaderboard() {
  return (
    <div className="leaderboard-page">
      <h1 className="lb-title">Leaderboard</h1>
      <p className="lb-subtitle">Top champions this month</p>

      <div className="lb-podium">
        {MOCK_LEADERBOARD.slice(0, 3).map((user, i) => (
          <div className={`podium-item podium-${i + 1}`} key={user.rank}>
            <span className="podium-rank">#{user.rank}</span>
            <div className="podium-avatar" style={{ width: i === 0 ? 60 : 48, height: i === 0 ? 60 : 48 }}>
              {user.name.charAt(0)}
            </div>
            <span className="podium-name">{user.name.split(' ')[0]}</span>
            <span className="podium-views">{formatNumber(user.views)}</span>
          </div>
        ))}
      </div>

      <div className="lb-list">
        {MOCK_LEADERBOARD.map((user) => (
          <div
            className={`lb-row ${user.isCurrentUser ? 'lb-row--current' : ''}`}
            key={user.rank}
          >
            <span className="lb-rank">#{user.rank}</span>
            <div className="lb-user">
              <div className="lb-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="lb-user-info">
                <div className="lb-user-name-row">
                  <span className="lb-user-name">{user.name}</span>
                  {user.isCurrentUser && (
                    <span className="lb-you-chip">YOU</span>
                  )}
                </div>
                <span className="lb-user-handle">{user.handle}</span>
              </div>
            </div>
            <div className="lb-stats">
              <span className="lb-stat-views">{formatNumber(user.views)}</span>
              <span className="lb-stat-earnings">${formatNumber(user.earnings)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
