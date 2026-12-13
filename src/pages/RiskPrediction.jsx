import React, { useState } from 'react';
import { Calendar, Cpu, Globe, Sparkles } from 'lucide-react';
import PredictionCard from '../components/PredictionCard';
import RiskChart from '../components/RiskChart';
import { MONITORED_REGIONS, runDemoPrediction } from '../data/sampleData';

function getDefaultDateTimeLocal() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

function RiskPrediction({ regions = MONITORED_REGIONS, onPredictionGenerated }) {
  const [regionId, setRegionId] = useState(regions[0]?.id || 'india');
  const [dateTime, setDateTime] = useState(getDefaultDateTimeLocal);
  const [prediction, setPrediction] = useState(() =>
    runDemoPrediction(regions[0]?.id || 'india', getDefaultDateTimeLocal(), regions)
  );

  const handlePredict = (e) => {
    e.preventDefault();
    const result = runDemoPrediction(regionId, dateTime, regions);
    setPrediction(result);
    if (onPredictionGenerated) {
      onPredictionGenerated(result);
    }
  };

  const trajectoryDatasets = [
    {
      label: 'Predicted Disturbance Risk (% Demo)',
      data: prediction.hourlyRiskSeries,
      borderColor: '#f97316',
      backgroundColor: 'rgba(249, 115, 22, 0.14)',
      fill: true,
      tension: 0.36,
    },
    {
      label: 'Estimated GNSS Reliability (% Demo)',
      data: prediction.hourlyReliabilitySeries,
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34, 211, 238, 0.12)',
      fill: true,
      tension: 0.36,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div className="sim-banner fade-in-up">
        <div className="sim-banner-left">
          <span className="sim-pill">
            <span className="sim-dot" />
            Demonstration Model
          </span>
          <span>
            Predictions use a deterministic demonstration heuristic &amp; sample parameters. Do not treat outputs as scientifically validated GNSS forecasts.
          </span>
        </div>
      </div>

      <section className="page-header">
        <div>
          <h1 className="page-title">GNSS Signal Risk Prediction</h1>
          <p className="page-subtitle">
            Select a geographical region and forecast timestamp to compute a demonstration disturbance risk estimate.
          </p>
        </div>
      </section>

      <section className="glass-card panel-card">
        <form onSubmit={handlePredict} className="form-grid">
          <div className="field-group">
            <label htmlFor="region-select" className="field-label">
              <Globe size={15} color="#22d3ee" />
              Target Region
            </label>
            <select
              id="region-select"
              className="field-control"
              value={regionId}
              onChange={(e) => setRegionId(e.target.value)}
            >
              {regions.map((region) => (
                <option key={region.id} value={region.id}>
                  {region.name} — {region.subRegion}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="datetime-select" className="field-label">
              <Calendar size={15} color="#8b5cf6" />
              Forecast Date &amp; Time
            </label>
            <input
              id="datetime-select"
              type="datetime-local"
              className="field-control"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <button type="submit" className="btn-primary" style={{ height: '42px' }}>
              <Sparkles size={16} />
              Predict GNSS Risk
            </button>
          </div>
        </form>
      </section>

      <section className="prediction-result-grid">
        <PredictionCard prediction={prediction} />

        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">
                <Cpu size={18} color="#8b5cf6" />
                10-Hour Forecast Window (Demo)
              </h3>
              <p className="panel-subtitle">
                Projected risk probability vs. estimated GNSS positioning reliability for {prediction.region.name}
              </p>
            </div>
          </div>

          <RiskChart
            type="line"
            labels={prediction.hourlyLabels}
            datasets={trajectoryDatasets}
            heightClass="chart-container-tall"
            yLabel="Percentage (%)"
          />

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'rgba(10, 16, 36, 0.72)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <strong style={{ color: 'var(--text-primary)' }}>Architecture Note:</strong>{' '}
            In production, this form submits region coordinates and forecast horizon to a FastAPI backend running Scikit-learn, XGBoost, or PyTorch models trained on historical IGS IONEX &amp; NOAA space-weather datasets.
          </div>
        </div>
      </section>
    </div>
  );
}

export default RiskPrediction;
