import React, { useEffect, useState } from 'react';
import {
  Activity,
  Pause,
  Play,
  Radio,
  Satellite,
  Sun,
  Waves,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import RiskChart from '../components/RiskChart';
import { MONITORED_REGIONS, RISK_META } from '../data/sampleData';

function LiveMonitoring({ regions = MONITORED_REGIONS }) {
  const [isStreaming, setIsStreaming] = useState(true);
  const [tickCount, setTickCount] = useState(0);
  const [liveState, setLiveState] = useState(() => ({
    tec: 48.6,
    reliability: 86.4,
    kpIndex: 3.7,
    solarFlux: 148,
    scintillation: 0.41,
    l1Stability: 91,
    l2Stability: 84,
    l5Stability: 89,
    labels: ['T-15s', 'T-12s', 'T-9s', 'T-6s', 'T-3s', 'Now'],
    tecHistory: [45.2, 46.8, 47.4, 48.1, 47.9, 48.6],
    relHistory: [88.1, 87.4, 87.0, 86.8, 86.9, 86.4],
  }));

  useEffect(() => {
    if (!isStreaming) return undefined;

    const interval = setInterval(() => {
      setTickCount((c) => c + 1);
      setLiveState((prev) => {
        const delta = (Math.random() - 0.48) * 3.4;
        const nextTec = Math.max(22, Math.min(82, Number((prev.tec + delta).toFixed(1))));
        const nextRel = Math.max(
          68,
          Math.min(98, Number((99 - nextTec * 0.27 + (Math.random() - 0.5) * 1.2).toFixed(1)))
        );
        const nextKp = Math.max(1.0, Math.min(7.0, Number((2.2 + nextTec / 25).toFixed(1))));
        const nextFlux = Math.round(135 + (nextTec - 40) * 0.6 + (Math.random() - 0.5) * 4);
        const nextS4 = Math.max(0.1, Math.min(0.85, Number((nextTec / 110).toFixed(2))));

        const nowLabel = new Date().toLocaleTimeString('en-US', {
          hour12: false,
          minute: '2-digit',
          second: '2-digit',
        });

        return {
          tec: nextTec,
          reliability: nextRel,
          kpIndex: nextKp,
          solarFlux: nextFlux,
          scintillation: nextS4,
          l1Stability: Math.max(70, Math.min(99, Math.round(nextRel + 4))),
          l2Stability: Math.max(64, Math.min(98, Math.round(nextRel - 3))),
          l5Stability: Math.max(68, Math.min(99, Math.round(nextRel + 2))),
          labels: [...prev.labels.slice(1), nowLabel],
          tecHistory: [...prev.tecHistory.slice(1), nextTec],
          relHistory: [...prev.relHistory.slice(1), nextRel],
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const disturbanceBadge =
    liveState.tec >= 62
      ? { label: 'High Disturbance (Sim)', cls: 'risk-high' }
      : liveState.tec >= 42
        ? { label: 'Moderate Activity (Sim)', cls: 'risk-moderate' }
        : { label: 'Quiet Ionosphere (Sim)', cls: 'risk-low' };

  const liveDatasets = [
    {
      label: 'Simulated Global TEC (TECU)',
      data: liveState.tecHistory,
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34, 211, 238, 0.16)',
      fill: true,
      tension: 0.35,
    },
    {
      label: 'Estimated Signal Reliability (%)',
      data: liveState.relHistory,
      borderColor: '#10b981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.35,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div className="sim-banner fade-in-up">
        <div className="sim-banner-left">
          <span className="sim-pill">
            <span className="sim-dot" />
            Simulated Stream
          </span>
          <span>
            Live values update every 3 seconds using a synthetic generator. This interface is not connected to real scientific satellites or receivers.
          </span>
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={() => setIsStreaming((prev) => !prev)}
          style={{ whiteSpace: 'nowrap' }}
        >
          {isStreaming ? <Pause size={15} /> : <Play size={15} />}
          {isStreaming ? 'Pause Stream' : 'Resume Stream'}
        </button>
      </div>

      <section className="page-header">
        <div>
          <h1 className="page-title">Live Ionospheric Monitoring</h1>
          <p className="page-subtitle">
            Simulated Total Electron Content (TEC), solar flux proxy, and multi-frequency GNSS signal stability.
          </p>
        </div>
        <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          Stream Packets (Sim): #{tickCount + 120} • Status: {isStreaming ? 'Streaming' : 'Paused'}
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          title="Simulated Mean TEC"
          value={liveState.tec}
          unit="TECU"
          status={disturbanceBadge.label}
          statusClass={disturbanceBadge.cls}
          trend="3s rolling synthetic tick"
          trendDirection={liveState.tec > 50 ? 'down' : 'up'}
          iconName="Activity"
          accent="cyan"
        />
        <StatCard
          title="GNSS Signal Reliability"
          value={`${liveState.reliability}%`}
          unit="All-Band Est."
          status={liveState.reliability > 88 ? 'Nominal' : 'Degraded Watch'}
          statusClass={liveState.reliability > 88 ? 'risk-low' : 'risk-moderate'}
          trend={`S4 Proxy: ${liveState.scintillation}`}
          trendDirection={liveState.reliability > 88 ? 'up' : 'down'}
          iconName="Satellite"
          accent="blue"
        />
        <StatCard
          title="Solar Activity Indicator"
          value={liveState.solarFlux}
          unit="sfu (F10.7 Sim)"
          status={liveState.solarFlux > 155 ? 'Active Sun' : 'Moderate Flux'}
          statusClass={liveState.solarFlux > 155 ? 'risk-high' : 'risk-moderate'}
          trend={`Geomagnetic Kp: ${liveState.kpIndex}`}
          trendDirection="up"
          iconName="AlertTriangle"
          accent="orange"
        />
        <StatCard
          title="GNSS Disturbance Status"
          value={`Kp ${liveState.kpIndex}`}
          unit="Geomagnetic"
          status={liveState.kpIndex >= 5 ? 'Minor Storm (Sim)' : 'Unsettled (Sim)'}
          statusClass={liveState.kpIndex >= 5 ? 'risk-high' : 'risk-moderate'}
          trend="Demo threshold monitor"
          trendDirection={liveState.kpIndex >= 5 ? 'down' : 'up'}
          iconName="ShieldCheck"
          accent="violet"
        />
      </section>

      <section className="dashboard-split">
        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <Waves size={18} color="#22d3ee" />
                Real-Time TEC &amp; Reliability Telemetry (Simulated)
              </h2>
              <p className="panel-subtitle">
                Dynamic demonstration trace showing inverse correlation between TEC spikes and GNSS lock stability
              </p>
            </div>
            <span className={`risk-badge ${disturbanceBadge.cls}`}>
              <span className="risk-badge-dot" />
              {disturbanceBadge.label}
            </span>
          </div>

          <RiskChart
            type="line"
            labels={liveState.labels}
            datasets={liveDatasets}
            yLabel="TECU / % Stability"
          />
        </div>

        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <Radio size={18} color="#8b5cf6" />
                Signal Band Reliability Indicators
              </h2>
              <p className="panel-subtitle">
                Simulated carrier-lock quality across GNSS frequencies
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { band: 'GPS L1 (1575.42 MHz)', value: liveState.l1Stability, color: '#22d3ee' },
              { band: 'GPS L2C (1227.60 MHz)', value: liveState.l2Stability, color: '#8b5cf6' },
              { band: 'GPS L5 / Galileo E5a (1176.45 MHz)', value: liveState.l5Stability, color: '#3b82f6' },
            ].map((item) => (
              <div key={item.band} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                  <span>{item.band}</span>
                  <span className="font-mono" style={{ fontWeight: 600 }}>
                    {item.value}%
                  </span>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill"
                    style={{ width: `${item.value}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '8px',
              padding: '14px',
              borderRadius: '12px',
              background: 'rgba(10, 16, 36, 0.72)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.84rem' }}>
              <Sun size={16} color="#facc15" />
              Solar &amp; Ionospheric Coupling Summary (Sim)
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Higher solar EUV irradiance (F10.7 = {liveState.solarFlux} sfu) elevates background ionization. Combined with geomagnetic Kp {liveState.kpIndex}, low-latitude zones experience stronger phase scintillation.
            </p>
          </div>
        </div>
      </section>

      <section className="glass-card panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">
              <Activity size={18} color="#22d3ee" />
              Regional Telemetry Matrix (Simulated Baseline)
            </h2>
            <p className="panel-subtitle">
              Snapshot of synthetic ionospheric conditions across monitored sectors
            </p>
          </div>
        </div>

        <div className="region-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Region</th>
                <th>Monitoring Sector</th>
                <th>TEC (Sim)</th>
                <th>S4 Proxy</th>
                <th>Est. Reliability</th>
                <th>Risk Status</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region) => {
                const meta = RISK_META[region.riskLevel];
                const dynamicTec = (region.tec + (liveState.tec - 48.6) * 0.25).toFixed(1);
                return (
                  <tr key={region.id}>
                    <td style={{ fontWeight: 600 }}>{region.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{region.subRegion}</td>
                    <td className="font-mono">{dynamicTec} TECU</td>
                    <td className="font-mono">{region.s4Index}</td>
                    <td className="font-mono">{region.signalReliability}%</td>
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

export default LiveMonitoring;
