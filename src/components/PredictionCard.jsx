import React from 'react';
import { AlertCircle, CheckCircle2, Cpu, Gauge } from 'lucide-react';
import { RISK_META } from '../data/sampleData';

function CircularRing({ value, label, color, suffix = '%' }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="ring-card">
      <div className="ring-svg-wrap">
        <svg className="ring-svg" width="104" height="104" viewBox="0 0 104 104">
          <circle
            cx="52"
            cy="52"
            r={radius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.14)"
            strokeWidth="8"
          />
          <circle
            cx="52"
            cy="52"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <span className="ring-center-value">
          {value}
          {suffix}
        </span>
      </div>
      <span className="ring-title">{label}</span>
    </div>
  );
}

function PredictionCard({ prediction }) {
  if (!prediction) return null;

  const meta = RISK_META[prediction.disturbanceLevel] || RISK_META['Low Risk'];

  return (
    <div className="glass-card panel-card fade-in-up">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">
            <Cpu size={18} color="#22d3ee" />
            Demonstration Forecast Output — {prediction.region.name}
          </h3>
          <p className="panel-subtitle">{prediction.region.subRegion}</p>
        </div>
        <span className={`risk-badge ${meta.badgeClass}`}>
          <span className="risk-badge-dot" />
          {prediction.disturbanceLevel}
        </span>
      </div>

      <div className="ring-metrics-row">
        <CircularRing
          value={prediction.riskProbability}
          label="Risk Probability"
          color={meta.color}
        />
        <CircularRing
          value={prediction.estimatedReliability}
          label="Est. GNSS Reliability"
          color="#22d3ee"
        />
        <CircularRing
          value={prediction.confidenceScore}
          label="Confidence Score"
          color="#8b5cf6"
        />
      </div>

      <div className="grid-two-col">
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: 'rgba(10, 16, 36, 0.7)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            Predicted Vertical TEC (Demo)
          </div>
          <div
            className="font-display"
            style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '4px', color: '#38bdf8' }}
          >
            {prediction.predictedTec} TECU
          </div>
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: 'rgba(10, 16, 36, 0.7)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            Scintillation S4 Proxy (Demo)
          </div>
          <div
            className="font-display"
            style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '4px', color: '#a78bfa' }}
          >
            {prediction.scintillationIndex}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '12px 14px',
          borderRadius: '12px',
          background: 'rgba(15, 23, 51, 0.55)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}
        >
          <Gauge size={15} color="#22d3ee" />
          Demonstration Model Drivers
        </div>
        {prediction.factors.map((factor) => (
          <div
            key={factor.label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>{factor.label}</span>
            <span className="font-mono" style={{ color: '#e2e8f0' }}>
              {factor.impact}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '8px',
          fontSize: '0.78rem',
          color: '#94a3b8',
          padding: '10px 12px',
          borderRadius: '10px',
          background: 'rgba(250, 204, 21, 0.06)',
          border: '1px solid rgba(250, 204, 21, 0.22)',
        }}
      >
        {prediction.disturbanceLevel === 'Low Risk' ? (
          <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
        ) : (
          <AlertCircle size={16} color="#facc15" style={{ flexShrink: 0, marginTop: '2px' }} />
        )}
        <span>{prediction.disclaimer}</span>
      </div>
    </div>
  );
}

export default PredictionCard;
