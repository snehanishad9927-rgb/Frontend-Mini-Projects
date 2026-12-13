import React from 'react';
import {
  Compass,
  Cpu,
  Database,
  Layers,
  Radar,
  ShieldAlert,
} from 'lucide-react';

const OBJECTIVES = [
  'Collect ionospheric observations from GNSS receiver networks and space-weather sources.',
  'Identify unusual atmospheric patterns and Total Electron Content (TEC) gradients.',
  'Predict possible ionospheric disturbances using statistical and machine learning models.',
  'Estimate geographical GNSS signal risk and positioning reliability.',
  'Visualize forecasts and confidence estimates on an interactive global map.',
];

const FUTURE_SCOPE = [
  {
    title: 'Integration with Real Scientific Datasets',
    desc: 'Connect directly to NOAA Space Weather Prediction Center (SWPC), NASA CDDIS IONEX maps, and IGS station streams.',
    icon: Database,
  },
  {
    title: 'Machine Learning-Based Forecasting',
    desc: 'Deploy trained Scikit-learn, XGBoost, and PyTorch spatio-temporal models served via FastAPI & PostgreSQL/PostGIS.',
    icon: Cpu,
  },
  {
    title: 'Real-Time Space-Weather Monitoring',
    desc: 'Ingest solar wind, Kp/Dst geomagnetic indices, and EUV flux in real time for early-warning alerts.',
    icon: Radar,
  },
  {
    title: 'GNSS Signal Quality Analysis',
    desc: 'Correlate predicted ionospheric scintillation (S4 / ROTI) with observed carrier-to-noise drops and positioning errors.',
    icon: Compass,
  },
];

function About() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <section className="about-hero fade-in-up">
        <span className="sim-pill" style={{ alignSelf: 'flex-start' }}>
          About IonoGuard
        </span>
        <h1 className="page-title">
          Predicting When GPS Signals May Become Unreliable
        </h1>
        <p style={{ color: '#cbd5e1', maxWidth: '860px', fontSize: '0.96rem', lineHeight: 1.65 }}>
          IonoGuard aims to bridge space-weather science and ground-level satellite navigation — helping aviation, maritime, surveying, and precision agriculture users anticipate ionospheric GNSS signal degradation before it impacts positioning accuracy.
        </p>
      </section>

      <section className="grid-two-col">
        <div className="glass-card panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <ShieldAlert size={18} color="#fb923c" />
              Problem Statement
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
            GPS and other GNSS satellite signals travel thousands of kilometers through Earth’s upper atmosphere, passing through an electrically charged layer called the <strong style={{ color: 'var(--text-primary)' }}>ionosphere</strong>. Solar flares, geomagnetic storms, and equatorial plasma bubbles alter electron density in this layer, causing signal delay, phase scintillation, and reduced positioning accuracy.
          </p>
        </div>

        <div className="glass-card panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <Layers size={18} color="#22d3ee" />
              Proposed Solution
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
            IonoGuard analyzes historical and current ionospheric observations using statistical techniques and machine learning to estimate the likelihood of upcoming disturbances, connect them to regional GNSS signal risk, and present clear forecasts with confidence estimates on an interactive world map.
          </p>
        </div>
      </section>

      <section className="glass-card panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Project Objectives</h2>
            <p className="panel-subtitle">
              Core engineering milestones from data acquisition to interactive risk visualization
            </p>
          </div>
        </div>

        <div className="objective-list">
          {OBJECTIVES.map((text, index) => (
            <div key={text} className="objective-item">
              <div className="objective-num">{index + 1}</div>
              <p style={{ fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.5 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-card panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Future Scope &amp; Scientific Roadmap</h2>
            <p className="panel-subtitle">
              Planned transition from simulated frontend prototype to live scientific inference platform
            </p>
          </div>
        </div>

        <div className="grid-two-col">
          {FUTURE_SCOPE.map(({ title, desc, icon: Icon }) => (
            <div
              key={title}
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'rgba(10, 16, 36, 0.72)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
              }}
            >
              <div className="stat-icon-wrap stat-icon-cyan">
                <Icon size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: '4px' }}>
                  {title}
                </h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: '14px 18px',
          borderRadius: '12px',
          background: 'rgba(250, 204, 21, 0.06)',
          border: '1px solid rgba(250, 204, 21, 0.25)',
          fontSize: '0.84rem',
          color: '#cbd5e1',
        }}
      >
        <strong style={{ color: '#fde047' }}>Scientific Transparency Notice:</strong>{' '}
        This web application currently operates on simulated sample datasets and a demonstration heuristic for prediction UI testing. Its modular React structure is designed to integrate directly with future backend APIs (FastAPI, PostgreSQL/PostGIS, PyTorch/XGBoost) and real GNSS/ionospheric datasets.
      </section>
    </div>
  );
}

export default About;
