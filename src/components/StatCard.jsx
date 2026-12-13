import React from 'react';
import {
  Activity,
  AlertTriangle,
  Satellite,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

const ICON_MAP = {
  Activity,
  Satellite,
  AlertTriangle,
  ShieldCheck,
};

function StatCard({
  title,
  value,
  unit,
  status,
  statusClass = 'risk-low',
  trend,
  trendDirection = 'up',
  iconName = 'Activity',
  accent = 'cyan',
}) {
  const IconComponent = ICON_MAP[iconName] || Activity;

  return (
    <article className="glass-card glass-card-interactive stat-card fade-in-up">
      <div className="stat-card-top">
        <div>
          <p className="stat-label">{title}</p>
        </div>
        <div className={`stat-icon-wrap stat-icon-${accent}`}>
          <IconComponent size={20} />
        </div>
      </div>

      <div className="stat-value-row">
        <span className="stat-value">{value}</span>
        {unit && <span className="stat-unit">{unit}</span>}
      </div>

      <div className="stat-bottom">
        <span className={`risk-badge ${statusClass}`}>
          <span className="risk-badge-dot" />
          {status}
        </span>

        {trend && (
          <span
            className={`stat-trend ${
              trendDirection === 'up' ? 'trend-up' : 'trend-down'
            }`}
          >
            {trendDirection === 'up' ? (
              <TrendingUp size={14} />
            ) : (
              <TrendingDown size={14} />
            )}
            {trend}
          </span>
        )}
      </div>
    </article>
  );
}

export default StatCard;
