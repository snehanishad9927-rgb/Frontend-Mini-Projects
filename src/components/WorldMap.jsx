import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  CircleMarker,
  GeoJSON,
  MapContainer,
  Popup,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import { Filter, RotateCcw } from 'lucide-react';
import indiaStatesGeoJson from '../data/indiaStates.json';
import {
  INDIA_STATES_DATA,
  RISK_LEVELS,
  RISK_META,
  runDemoPrediction,
} from '../data/sampleData';

const FILTER_OPTIONS = [
  'All',
  RISK_LEVELS.LOW,
  RISK_LEVELS.MODERATE,
  RISK_LEVELS.HIGH,
  RISK_LEVELS.VERY_HIGH,
];

const INDIA_CENTER = [22.35, 82.8];
const INDIA_BOUNDS = [
  [6.5, 67.8],
  [37.2, 97.6],
];
const INDIA_MAX_BOUNDS = [
  [3.5, 63.0],
  [40.0, 102.0],
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStatePopupHtml(region, pred) {
  const meta = RISK_META[region.riskLevel] || RISK_META[RISK_LEVELS.LOW];
  const riskProb = region.riskProbability ?? pred.riskProbability;
  return `
    <div class="map-popup">
      <div class="map-popup-header">
        <div>
          <div class="map-popup-title">${escapeHtml(region.name)}</div>
          <div class="map-popup-coords">${escapeHtml(region.adminType || 'Region')} • ${region.lat.toFixed(2)}°, ${region.lng.toFixed(2)}°</div>
        </div>
        <span class="risk-badge ${meta.badgeClass}">
          ${escapeHtml(region.riskLevel)}
        </span>
      </div>
      <div class="map-popup-metrics">
        <div class="map-popup-stat">
          <div class="map-popup-stat-label">Signal Reliability</div>
          <div class="map-popup-stat-value">${region.signalReliability}%</div>
        </div>
        <div class="map-popup-stat">
          <div class="map-popup-stat-label">Pred. Confidence</div>
          <div class="map-popup-stat-value">${region.confidence}%</div>
        </div>
        <div class="map-popup-stat">
          <div class="map-popup-stat-label">Risk Prob. (Demo)</div>
          <div class="map-popup-stat-value">${riskProb}%</div>
        </div>
        <div class="map-popup-stat">
          <div class="map-popup-stat-label">Est. TEC (Sim)</div>
          <div class="map-popup-stat-value">${region.tec} TECU</div>
        </div>
      </div>
      <div class="map-popup-note">
        ${escapeHtml(region.summary)}
      </div>
    </div>
  `;
}

function IndiaMapController({
  selectedRegionId,
  regions,
  layerRefs,
  markerRefs,
  resetNonce,
  isPickingLocation,
  onMapPickCoordinates,
}) {
  const map = useMap();

  useMapEvents({
    click(e) {
      if (isPickingLocation && onMapPickCoordinates) {
        onMapPickCoordinates({
          lat: Number(e.latlng.lat.toFixed(4)),
          lng: Number(e.latlng.lng.toFixed(4)),
        });
      }
    },
  });

  // Fit India bounds on mount & container resize
  useEffect(() => {
    const fitIndia = () => {
      map.invalidateSize();
      map.fitBounds(INDIA_BOUNDS, { padding: [16, 16], animate: false });
    };

    const timer = setTimeout(fitIndia, 120);
    const container = map.getContainer();
    let observer = null;
    if (typeof ResizeObserver !== 'undefined' && container) {
      observer = new ResizeObserver(() => {
        map.invalidateSize();
      });
      observer.observe(container);
    }

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [map]);

  // Reset view when user clicks Reset India View
  useEffect(() => {
    if (resetNonce === 0) return;
    map.closePopup();
    map.fitBounds(INDIA_BOUNDS, { padding: [16, 16], animate: true });
  }, [map, resetNonce]);

  // Focus & open popup when a state or custom region is selected externally
  useEffect(() => {
    if (!selectedRegionId) return;

    const targetRegion = regions.find((r) => r.id === selectedRegionId);
    if (!targetRegion) return;

    const stateLayer = layerRefs.current[targetRegion.name.toLowerCase()];
    if (stateLayer && typeof stateLayer.getBounds === 'function') {
      const bounds = stateLayer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [44, 44], maxZoom: 6.5, animate: true });
      }
      stateLayer.openPopup();
      return;
    }

    const customMarker = markerRefs.current[targetRegion.id];
    if (customMarker) {
      map.flyTo([targetRegion.lat, targetRegion.lng], 6, { duration: 0.7 });
      customMarker.openPopup();
    }
  }, [selectedRegionId, regions, map, layerRefs, markerRefs]);

  return null;
}

function WorldMap({
  regions = INDIA_STATES_DATA,
  selectedRegionId = null,
  tall = false,
  onRegionClick,
  isPickingLocation = false,
  onMapPickCoordinates,
  draftCoords = null,
}) {
  const [riskFilter, setRiskFilter] = useState('All');
  const [resetNonce, setResetNonce] = useState(0);

  const layerRefs = useRef({});
  const markerRefs = useRef({});
  const onRegionClickRef = useRef(onRegionClick);

  useEffect(() => {
    onRegionClickRef.current = onRegionClick;
  }, [onRegionClick]);

  // Map every state/UT name to its active region record + prediction details
  const stateLookup = useMemo(() => {
    const map = {};
    INDIA_STATES_DATA.forEach((st) => {
      map[st.name.toLowerCase()] = st;
    });
    regions.forEach((r) => {
      if (!r.isCustom && r.name) {
        map[r.name.toLowerCase()] = r;
      }
    });
    return map;
  }, [regions]);

  const customRegions = useMemo(
    () =>
      regions.filter((r) => {
        if (!r.isCustom) return false;
        if (riskFilter === 'All') return true;
        return r.riskLevel === riskFilter;
      }),
    [regions, riskFilter]
  );

  const matchingStateCount = useMemo(() => {
    const statesList = Object.values(stateLookup);
    if (riskFilter === 'All') return statesList.length;
    return statesList.filter((st) => st.riskLevel === riskFilter).length;
  }, [stateLookup, riskFilter]);

  const getRegionForFeature = useCallback(
    (feature) => {
      const name = feature?.properties?.name || '';
      const found = stateLookup[name.toLowerCase()];
      if (found) return found;

      return {
        id: `in-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name,
        adminType: feature?.properties?.adminType || 'State',
        subRegion: `${feature?.properties?.adminType || 'State'} • India`,
        lat: 22.35,
        lng: 82.8,
        riskLevel: RISK_LEVELS.MODERATE,
        signalReliability: 88.0,
        confidence: 87,
        tec: 42.0,
        s4Index: 0.35,
        baselineFactor: 0.45,
        summary: 'Simulated ionospheric risk baseline for Indian monitoring sector.',
      };
    },
    [stateLookup]
  );

  const getFeatureStyle = useCallback(
    (feature) => {
      const region = getRegionForFeature(feature);
      const meta = RISK_META[region.riskLevel] || RISK_META[RISK_LEVELS.MODERATE];
      const matchesFilter = riskFilter === 'All' || region.riskLevel === riskFilter;
      const isSelected = selectedRegionId && region.id === selectedRegionId;

      if (!matchesFilter) {
        return {
          fillColor: '#1e293b',
          fillOpacity: 0.14,
          color: 'rgba(148, 163, 184, 0.32)',
          weight: 0.9,
        };
      }

      return {
        fillColor: meta.color,
        fillOpacity: isSelected ? 0.72 : 0.48,
        color: isSelected ? '#22d3ee' : '#e2e8f0',
        weight: isSelected ? 2.4 : 1.15,
        opacity: isSelected ? 1 : 0.78,
      };
    },
    [getRegionForFeature, riskFilter, selectedRegionId]
  );

  // Keep GeoJSON feature tooltips/popups synchronized when state predictions update
  const geoJsonVersionKey = useMemo(() => {
    const signature = Object.values(stateLookup)
      .map((r) => `${r.id}:${r.riskLevel}:${r.signalReliability}`)
      .join('|');
    return `${riskFilter}::${signature}`;
  }, [stateLookup, riskFilter]);

  const onEachFeature = useCallback(
    (feature, layer) => {
      const region = getRegionForFeature(feature);
      const pred = runDemoPrediction(region.id, null, regions);
      const meta = RISK_META[region.riskLevel] || RISK_META[RISK_LEVELS.MODERATE];

      layerRefs.current[region.name.toLowerCase()] = layer;

      layer.bindTooltip(`${region.name} • ${meta.shortLabel} Risk`, {
        sticky: true,
        direction: 'top',
        className: 'india-state-tooltip',
      });

      layer.bindPopup(buildStatePopupHtml(region, pred), { maxWidth: 290 });

      layer.on({
        mouseover(e) {
          const targetLayer = e.target;
          targetLayer.setStyle({
            fillOpacity: 0.76,
            color: '#22d3ee',
            weight: 2.2,
          });
          if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
            targetLayer.bringToFront();
          }
        },
        mouseout(e) {
          e.target.setStyle(getFeatureStyle(feature));
        },
        click() {
          if (onRegionClickRef.current) {
            onRegionClickRef.current(region.id);
          }
        },
      });
    },
    [getRegionForFeature, getFeatureStyle, regions]
  );

  const handleResetView = () => {
    setResetNonce((n) => n + 1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div className="filter-bar" role="group" aria-label="Filter Indian states by risk level">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
              marginRight: '4px',
            }}
          >
            <Filter size={14} color="#22d3ee" />
            Risk Filter:
          </span>
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`filter-chip ${riskFilter === option ? 'active' : ''}`}
              onClick={() => setRiskFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={handleResetView}
          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
        >
          <RotateCcw size={14} />
          Reset India View
        </button>
      </div>

      <div
        className={`map-wrapper ${tall ? 'map-tall' : ''} ${
          isPickingLocation ? 'map-picking' : ''
        }`}
      >
        <MapContainer
          center={INDIA_CENTER}
          zoom={4.5}
          minZoom={4}
          maxZoom={9}
          zoomSnap={0.25}
          maxBounds={INDIA_MAX_BOUNDS}
          maxBoundsViscosity={1.0}
          attributionControl={false}
          style={{ width: '100%', height: '100%' }}
        >
          <IndiaMapController
            selectedRegionId={selectedRegionId}
            regions={regions}
            layerRefs={layerRefs}
            markerRefs={markerRefs}
            resetNonce={resetNonce}
            isPickingLocation={isPickingLocation}
            onMapPickCoordinates={onMapPickCoordinates}
          />

          <GeoJSON
            key={geoJsonVersionKey}
            data={indiaStatesGeoJson}
            style={getFeatureStyle}
            onEachFeature={onEachFeature}
          />

          {customRegions.map((region) => {
            const meta = RISK_META[region.riskLevel] || RISK_META[RISK_LEVELS.MODERATE];
            return (
              <CircleMarker
                key={region.id}
                center={[region.lat, region.lng]}
                radius={8}
                pathOptions={{
                  color: '#ffffff',
                  weight: 2,
                  fillColor: meta.color,
                  fillOpacity: 0.95,
                }}
                ref={(el) => {
                  if (el) markerRefs.current[region.id] = el;
                }}
                eventHandlers={{
                  click: () => {
                    if (onRegionClickRef.current) {
                      onRegionClickRef.current(region.id);
                    }
                  },
                }}
              >
                <Popup maxWidth={280}>
                  <div className="map-popup">
                    <div className="map-popup-header">
                      <div>
                        <div className="map-popup-title">{region.name}</div>
                        <div className="map-popup-coords">
                          Custom Node • {region.lat.toFixed(2)}°, {region.lng.toFixed(2)}°
                        </div>
                      </div>
                      <span className={`risk-badge ${meta.badgeClass}`}>
                        {region.riskLevel}
                      </span>
                    </div>
                    <div className="map-popup-metrics">
                      <div className="map-popup-stat">
                        <div className="map-popup-stat-label">Signal Reliability</div>
                        <div className="map-popup-stat-value">{region.signalReliability}%</div>
                      </div>
                      <div className="map-popup-stat">
                        <div className="map-popup-stat-label">Pred. Confidence</div>
                        <div className="map-popup-stat-value">{region.confidence}%</div>
                      </div>
                      <div className="map-popup-stat">
                        <div className="map-popup-stat-label">Est. TEC (Sim)</div>
                        <div className="map-popup-stat-value">{region.tec} TECU</div>
                      </div>
                      <div className="map-popup-stat">
                        <div className="map-popup-stat-label">S4 Proxy (Sim)</div>
                        <div className="map-popup-stat-value">{region.s4Index}</div>
                      </div>
                    </div>
                    <div className="map-popup-note">{region.summary}</div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}

          {draftCoords &&
            Number.isFinite(Number(draftCoords.lat)) &&
            Number.isFinite(Number(draftCoords.lng)) && (
              <CircleMarker
                center={[Number(draftCoords.lat), Number(draftCoords.lng)]}
                radius={10}
                pathOptions={{
                  color: '#22d3ee',
                  weight: 2.5,
                  dashArray: '4 3',
                  fillColor: '#22d3ee',
                  fillOpacity: 0.25,
                }}
              />
            )}
        </MapContainer>

        {isPickingLocation && (
          <div className="map-pick-banner">
            Click anywhere on the India map to set Latitude &amp; Longitude
          </div>
        )}

        <div className="map-sim-tag">
          India States &amp; UTs ({matchingStateCount}/36)
        </div>

        <div className="map-legend">
          <div className="map-legend-title">India GNSS Disturbance Risk (Simulated)</div>
          <div className="map-legend-items">
            <div className="map-legend-item">
              <span className="legend-swatch" style={{ background: '#10b981' }} />
              Low Risk
            </div>
            <div className="map-legend-item">
              <span className="legend-swatch" style={{ background: '#facc15' }} />
              Moderate Risk
            </div>
            <div className="map-legend-item">
              <span className="legend-swatch" style={{ background: '#f97316' }} />
              High Risk
            </div>
            <div className="map-legend-item">
              <span className="legend-swatch" style={{ background: '#ef4444' }} />
              Very High Risk
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorldMap;
