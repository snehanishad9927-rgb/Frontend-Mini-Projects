import React, { useState } from 'react';
import {
  Crosshair,
  Globe,
  MapPin,
  Navigation,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import WorldMap from '../components/WorldMap';
import {
  MONITORED_REGIONS,
  RISK_LEVELS,
  RISK_META,
  createCustomRegion,
} from '../data/sampleData';

function GlobalMapPage({
  regions = MONITORED_REGIONS,
  selectedRegionId,
  onSelectRegion,
  onAddRegion,
  onRemoveRegion,
}) {
  const [activeId, setActiveId] = useState(selectedRegionId || regions[0]?.id);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isPickingLocation, setIsPickingLocation] = useState(false);
  const [formError, setFormError] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    subRegion: '',
    lat: '',
    lng: '',
    riskLevel: RISK_LEVELS.MODERATE,
  });

  const effectiveId =
    regions.find((r) => r.id === selectedRegionId)?.id ||
    regions.find((r) => r.id === activeId)?.id ||
    regions[0]?.id;

  const activeRegion =
    regions.find((r) => r.id === effectiveId) || regions[0];
  const activeMeta = RISK_META[activeRegion.riskLevel];

  const handleChoose = (id) => {
    setActiveId(id);
    if (onSelectRegion) onSelectRegion(id);
  };

  const handleMapPick = ({ lat, lng }) => {
    setFormState((prev) => ({
      ...prev,
      lat: String(lat),
      lng: String(lng),
    }));
    setIsPickingLocation(false);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const latNum = Number(formState.lat);
    const lngNum = Number(formState.lng);

    if (!trimmedName) {
      setFormError('Please enter a location name.');
      return;
    }
    if (
      formState.lat === '' ||
      Number.isNaN(latNum) ||
      latNum < -85 ||
      latNum > 85
    ) {
      setFormError('Latitude must be between -85 and 85.');
      return;
    }
    if (
      formState.lng === '' ||
      Number.isNaN(lngNum) ||
      lngNum < -180 ||
      lngNum > 180
    ) {
      setFormError('Longitude must be between -180 and 180.');
      return;
    }

    const newRegion = createCustomRegion({
      name: trimmedName,
      subRegion: formState.subRegion,
      lat: latNum,
      lng: lngNum,
      riskLevel: formState.riskLevel,
    });

    if (onAddRegion) {
      onAddRegion(newRegion);
    }
    handleChoose(newRegion.id);
    setFormState({
      name: '',
      subRegion: '',
      lat: '',
      lng: '',
      riskLevel: RISK_LEVELS.MODERATE,
    });
    setFormError('');
    setIsPickingLocation(false);
    setShowAddForm(false);
  };

  const draftCoords =
    showAddForm && formState.lat !== '' && formState.lng !== ''
      ? { lat: formState.lat, lng: formState.lng }
      : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div className="sim-banner fade-in-up">
        <div className="sim-banner-left">
          <span className="sim-pill">
            <span className="sim-dot" />
            Simulated Risk Overlays
          </span>
          <span>
            Geographical risk levels shown on OpenStreetMap are simulated sample values for visualization only, not actual scientific observations.
          </span>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            setIsPickingLocation(false);
            setFormError('');
          }}
          style={{ padding: '8px 14px', fontSize: '0.84rem', whiteSpace: 'nowrap' }}
        >
          {showAddForm ? <X size={15} /> : <Plus size={15} />}
          {showAddForm ? 'Close Add Location' : 'Add Location'}
        </button>
      </div>

      <section className="page-header">
        <div>
          <h1 className="page-title">Interactive Global Risk Map</h1>
          <p className="page-subtitle">
            Zoom, filter by disturbance tier, add custom monitoring locations, and click beacons to inspect simulated GNSS signal metrics.
          </p>
        </div>
      </section>

      {showAddForm && (
        <section className="glass-card panel-card fade-in-up">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <MapPin size={18} color="#22d3ee" />
                Add Custom Monitoring Location (Simulated)
              </h2>
              <p className="panel-subtitle">
                Enter coordinates manually or click &ldquo;Pick on Map&rdquo; and tap anywhere on the world map below.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsPickingLocation((prev) => !prev)}
              style={{
                borderColor: isPickingLocation ? 'var(--accent-cyan)' : undefined,
                color: isPickingLocation ? 'var(--accent-cyan)' : undefined,
                fontSize: '0.8rem',
              }}
            >
              <Crosshair size={15} />
              {isPickingLocation ? 'Cancel Map Pick' : 'Pick Coordinates on Map'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="add-location-grid">
            <div className="field-group">
              <label htmlFor="loc-name" className="field-label">
                Location Name *
              </label>
              <input
                id="loc-name"
                type="text"
                className="field-control"
                placeholder="e.g., Japan (Okinawa)"
                value={formState.name}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>

            <div className="field-group">
              <label htmlFor="loc-sub" className="field-label">
                Sector / Note
              </label>
              <input
                id="loc-sub"
                type="text"
                className="field-control"
                placeholder="e.g., Ryukyu GNSS Station"
                value={formState.subRegion}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, subRegion: e.target.value }))
                }
              />
            </div>

            <div className="field-group">
              <label htmlFor="loc-lat" className="field-label">
                Latitude (-85 to 85) *
              </label>
              <input
                id="loc-lat"
                type="number"
                step="any"
                className="field-control font-mono"
                placeholder="e.g., 26.2124"
                value={formState.lat}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, lat: e.target.value }))
                }
              />
            </div>

            <div className="field-group">
              <label htmlFor="loc-lng" className="field-label">
                Longitude (-180 to 180) *
              </label>
              <input
                id="loc-lng"
                type="number"
                step="any"
                className="field-control font-mono"
                placeholder="e.g., 127.6809"
                value={formState.lng}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, lng: e.target.value }))
                }
              />
            </div>

            <div className="field-group">
              <label htmlFor="loc-risk" className="field-label">
                Simulated Risk Level
              </label>
              <select
                id="loc-risk"
                className="field-control"
                value={formState.riskLevel}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, riskLevel: e.target.value }))
                }
              >
                <option value={RISK_LEVELS.LOW}>Low Risk</option>
                <option value={RISK_LEVELS.MODERATE}>Moderate Risk</option>
                <option value={RISK_LEVELS.HIGH}>High Risk</option>
                <option value={RISK_LEVELS.VERY_HIGH}>Very High Risk</option>
              </select>
            </div>

            <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              {formError ? (
                <span style={{ color: '#f87171', fontSize: '0.82rem' }}>{formError}</span>
              ) : (
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                  Added locations are stored locally in your browser and available across Search, Prediction, and Monitoring.
                </span>
              )}

              <button type="submit" className="btn-primary">
                <Plus size={16} />
                Save Location to Map
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="glass-card panel-card">
        <WorldMap
          regions={regions}
          selectedRegionId={effectiveId}
          onRegionClick={handleChoose}
          isPickingLocation={isPickingLocation}
          onMapPickCoordinates={handleMapPick}
          draftCoords={draftCoords}
          tall
        />
      </section>

      <section className="dashboard-split">
        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <Globe size={18} color="#22d3ee" />
                Monitored Geographical Sectors ({regions.length})
              </h2>
              <p className="panel-subtitle">
                Click Focus to center the interactive map on any region
              </p>
            </div>
          </div>

          <div className="region-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Region</th>
                  <th>Risk Level</th>
                  <th>Reliability (Sim)</th>
                  <th>Confidence</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {regions.map((region) => {
                  const meta = RISK_META[region.riskLevel];
                  return (
                    <tr key={region.id}>
                      <td style={{ fontWeight: 600 }}>
                        {region.name}
                        {region.isCustom && (
                          <span
                            style={{
                              marginLeft: '8px',
                              fontSize: '0.68rem',
                              padding: '2px 6px',
                              borderRadius: '999px',
                              background: 'rgba(34, 211, 238, 0.14)',
                              color: '#22d3ee',
                              border: '1px solid rgba(34, 211, 238, 0.3)',
                            }}
                          >
                            Custom
                          </span>
                        )}
                      </td>
                      <td>
                        <span className={`risk-badge ${meta.badgeClass}`}>
                          <span className="risk-badge-dot" />
                          {region.riskLevel}
                        </span>
                      </td>
                      <td className="font-mono">{region.signalReliability}%</td>
                      <td className="font-mono">{region.confidence}%</td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                            onClick={() => handleChoose(region.id)}
                          >
                            <Navigation size={12} />
                            Focus
                          </button>
                          {region.isCustom && onRemoveRegion && (
                            <button
                              type="button"
                              className="btn-secondary"
                              style={{
                                padding: '5px 8px',
                                fontSize: '0.76rem',
                                color: '#f87171',
                                borderColor: 'rgba(239, 68, 68, 0.3)',
                              }}
                              aria-label={`Remove ${region.name}`}
                              onClick={() => onRemoveRegion(region.id)}
                            >
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                <MapPin size={18} color="#8b5cf6" />
                Selected Sector Details
              </h2>
              <p className="panel-subtitle">{activeRegion.subRegion}</p>
            </div>
            <span className={`risk-badge ${activeMeta.badgeClass}`}>
              <span className="risk-badge-dot" />
              {activeRegion.riskLevel}
            </span>
          </div>

          <div className="grid-two-col">
            <div
              style={{
                padding: '12px',
                borderRadius: '10px',
                background: 'rgba(10, 16, 36, 0.72)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Est. Signal Reliability
              </div>
              <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#22d3ee' }}>
                {activeRegion.signalReliability}%
              </div>
            </div>

            <div
              style={{
                padding: '12px',
                borderRadius: '10px',
                background: 'rgba(10, 16, 36, 0.72)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Prediction Confidence
              </div>
              <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#a78bfa' }}>
                {activeRegion.confidence}%
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '14px',
              borderRadius: '12px',
              background: 'rgba(15, 23, 51, 0.55)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
            }}
          >
            <strong style={{ color: 'var(--text-primary)' }}>{activeRegion.name}:</strong>{' '}
            {activeRegion.summary}
          </div>

          <div className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            Coordinates: {activeRegion.lat.toFixed(4)}°, {activeRegion.lng.toFixed(4)}° • Simulated Footprint Radius: {activeRegion.radiusKm} km
          </div>
        </div>
      </section>
    </div>
  );
}

export default GlobalMapPage;
