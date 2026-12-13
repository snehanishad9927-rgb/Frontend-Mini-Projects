import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, LineChart, Radio } from 'lucide-react';
import StatCard from '../components/StatCard';
import WorldMap from '../components/WorldMap';
import RiskChart from '../components/RiskChart';
import {
  DASHBOARD_TIMELINE,
  MONITORED_REGIONS,
  OVERVIEW_STATS,
  RISK_META,
} from '../data/sampleData';

function Dashboard({ regions = MONITORED_REGIONS, selectedRegionId, onSelectRegion }) {
  const timelineDatasets = [
    {
      label: 'Global Mean TEC (TECU Sim)',
      data: DASHBOARD_TIMELINE.globalTec,
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34, 211, 238, 0.14)',
      fill: true,
      tension: 0.38,
      pointRadius: 3,
      pointBackgroundColor: '#22d3ee',
    },
    {
      label: 'GNSS Reliability (% Sim)',
      data: DASHBOARD_TIMELINE.signalReliability,
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      fill: true,
      tension: 0.38,
      pointRadius: 3,
      pointBackgroundColor: '#8b5cf6',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div className="sim-banner fade-in-up">
        <div className="sim-banner-left">
          <span className="sim-pill">
            <span className="sim-dot" />
            Simulated Data
          </span>
          <span>
            Displaying synthetic demonstration telemetry for space-weather visualization. Not connected to live GNSS or NOAA feeds.
          </span>
        </div>
        <Link to="/prediction" className="btn-secondary" style={{ whiteSpace: 'nowrap' }}>
          Run Forecast Demo <ArrowRight size={15} />
        </Link>
      </div>

      <section className="page-header">
        <div>
          <h1 className="page-title">Ionospheric &amp; GNSS Risk Overview</h1>
          <p className="page-subtitle">
            Monitor simulated Total Electron Content (TEC) anomalies and estimated satellite positioning reliability worldwide.
          </p>
        </div>
      </section>

      <section className="stats-grid" aria-label="Key telemetry indicators">
        {OVERVIEW_STATS.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </section>

      <section className="dashboard-split">
        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <Globe size={18} color="#22d3ee" />
                Global Disturbance Risk Map
              </h2>
              <p className="panel-subtitle">
                Click any monitored region marker to inspect simulated signal reliability and confidence.
              </p>
            </div>
            <Link to="/map" className="btn-secondary" style={{ fontSize: '0.8rem', padding: '7px 12px' }}>
              Expand Full Map <ArrowRight size={14} />
            </Link>
          </div>

          <WorldMap
            regions={regions}
            selectedRegionId={selectedRegionId}
            onRegionClick={onSelectRegion}
          />
        </div>

        <div className="glass-card panel-card" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="panel-header" style={{ marginBottom: '12px' }}>
              <div>
                <h2 className="panel-title">
                  <LineChart size={18} color="#8b5cf6" />
                  24h Ionospheric Profile (Simulated)
                </h2>
                <p className="panel-subtitle">
                  Diurnal TEC expansion vs. estimated GNSS stability
                </p>
              </div>
            </div>

            <RiskChart
              type="line"
              labels={DASHBOARD_TIMELINE.labels}
              datasets={timelineDatasets}
              yLabel="TECU / % Stability"
            />
          </div>

          <div
            style={{
              padding: '14px',
              borderRadius: '12px',
              background: 'rgba(10, 16, 36, 0.72)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Radio size={15} color="#22d3ee" />
                Priority Watch Regions (Simulated)
              </span>
              <Link to="/historical" style={{ color: 'var(--accent-cyan)', fontSize: '0.78rem' }}>
                View History →
              </Link>
            </div>

            {regions.slice(0, 5).map((region) => {
              const meta = RISK_META[region.riskLevel];
              return (
                <div
                  key={region.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.82rem',
                    paddingTop: '6px',
                    borderTop: '1px solid rgba(148, 163, 184, 0.08)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{region.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      Reliability: {region.signalReliability}% • Conf: {region.confidence}%
                    </div>
                  </div>
                  <span className={`risk-badge ${meta.badgeClass}`}>
                    <span className="risk-badge-dot" />
                    {meta.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
