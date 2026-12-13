import React, { useState } from 'react';
import { BarChart3, CalendarRange, LineChart } from 'lucide-react';
import RiskChart from '../components/RiskChart';
import {
  HISTORICAL_DATASETS,
  MONITORED_REGIONS,
  RISK_META,
} from '../data/sampleData';

const RANGE_OPTIONS = [
  { key: '7d', label: '7 Days' },
  { key: '30d', label: '30 Days' },
  { key: '90d', label: '90 Days' },
];

function HistoricalAnalysis() {
  const [range, setRange] = useState('7d');
  const dataset = HISTORICAL_DATASETS[range];

  const lineDatasets = [
    {
      label: 'Mean TEC (TECU Sim)',
      data: dataset.tecTrend,
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34, 211, 238, 0.14)',
      fill: true,
      tension: 0.35,
    },
    {
      label: 'GNSS Reliability (% Sim)',
      data: dataset.reliabilityTrend,
      borderColor: '#10b981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.35,
    },
  ];

  const barColors = MONITORED_REGIONS.map(
    (region) => RISK_META[region.riskLevel].color
  );

  const barDatasets = [
    {
      label: 'Disturbance Risk Index (% Sim)',
      data: dataset.regionalDisturbance,
      backgroundColor: barColors.map((c) => `${c}cc`),
      borderColor: barColors,
      borderWidth: 1.5,
      borderRadius: 6,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div className="sim-banner fade-in-up">
        <div className="sim-banner-left">
          <span className="sim-pill">
            <span className="sim-dot" />
            Simulated Archive
          </span>
          <span>
            Historical ionospheric activity and regional comparison charts use synthetic sample series for analytical demonstration.
          </span>
        </div>
      </div>

      <section className="page-header">
        <div>
          <h1 className="page-title">Historical Ionospheric Analysis</h1>
          <p className="page-subtitle">
            Explore temporal TEC patterns, disturbance correlations, and regional comparisons across selected time windows.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Select historical date range">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <CalendarRange size={15} color="#22d3ee" />
            Date Range:
          </span>
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`filter-chip ${range === opt.key ? 'active' : ''}`}
              onClick={() => setRange(opt.key)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="stats-grid">
        <div className="glass-card stat-card">
          <span className="stat-label">Peak Ionospheric TEC</span>
          <span className="stat-value" style={{ fontSize: '1.35rem' }}>
            {dataset.summary.peakTec}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {dataset.label}
          </span>
        </div>
        <div className="glass-card stat-card">
          <span className="stat-label">Maximum Kp Index</span>
          <span className="stat-value" style={{ fontSize: '1.35rem', color: '#fb923c' }}>
            {dataset.summary.maxKp}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Geomagnetic activity proxy
          </span>
        </div>
        <div className="glass-card stat-card">
          <span className="stat-label">Average GNSS Reliability</span>
          <span className="stat-value" style={{ fontSize: '1.35rem', color: '#34d399' }}>
            {dataset.summary.avgReliability}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Global synthetic composite
          </span>
        </div>
        <div className="glass-card stat-card">
          <span className="stat-label">Highest Disturbance Sector</span>
          <span className="stat-value" style={{ fontSize: '1.2rem', color: '#f87171' }}>
            {dataset.summary.mostAffected}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Equatorial &amp; SAA vulnerability
          </span>
        </div>
      </section>

      <section className="grid-two-col">
        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <LineChart size={18} color="#22d3ee" />
                Ionospheric Activity Over Time
              </h2>
              <p className="panel-subtitle">{dataset.label}</p>
            </div>
          </div>

          <RiskChart
            type="line"
            labels={dataset.timeLabels}
            datasets={lineDatasets}
            yLabel="TECU / % Reliability"
          />
        </div>

        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <BarChart3 size={18} color="#8b5cf6" />
                Regional Disturbance Levels
              </h2>
              <p className="panel-subtitle">
                Cross-region synthetic disturbance index comparison
              </p>
            </div>
          </div>

          <RiskChart
            type="bar"
            labels={MONITORED_REGIONS.map((r) => r.name)}
            datasets={barDatasets}
            yLabel="Risk Index (%)"
          />
        </div>
      </section>

      <section className="glass-card panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Regional Historical Comparison</h2>
            <p className="panel-subtitle">
              Comparing simulated disturbance indices, TEC profiles, and GNSS reliability across geographical sectors
            </p>
          </div>
        </div>

        <div className="region-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Geographical Region</th>
                <th>Disturbance Index ({range.toUpperCase()})</th>
                <th>Baseline TEC (Sim)</th>
                <th>Est. Reliability</th>
                <th>Confidence</th>
                <th>Risk Classification</th>
              </tr>
            </thead>
            <tbody>
              {MONITORED_REGIONS.map((region, idx) => {
                const meta = RISK_META[region.riskLevel];
                const distVal = dataset.regionalDisturbance[idx] ?? 35;
                return (
                  <tr key={region.id}>
                    <td style={{ fontWeight: 600 }}>{region.name}</td>
                    <td className="font-mono">{distVal}%</td>
                    <td className="font-mono">{region.tec} TECU</td>
                    <td className="font-mono">{region.signalReliability}%</td>
                    <td className="font-mono">{region.confidence}%</td>
                    <td>
                      <span className={`risk-badge ${meta.badgeClass}`}>
                        <span className="risk-badge-dot" />
                        {region.riskLevel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default HistoricalAnalysis;
