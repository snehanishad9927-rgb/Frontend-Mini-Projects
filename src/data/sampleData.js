/**
 * IonoGuard Simulated Dataset & Demonstration Prediction Engine
 * ---------------------------------------------------------------------------
 * IMPORTANT SCIENTIFIC LIMITATION:
 * All telemetry, ionospheric TEC values, disturbance indices, and forecasts
 * in this module are SIMULATED demonstration data designed for UI/UX and
 * architecture prototyping. They are NOT live space-weather observations or
 * scientifically validated GNSS forecasts.
 *
 * Future Integration Points:
 * - NOAA SWPC Real-Time Solar Wind & Kp Index JSON feeds
 * - IGS / NASA CDDIS Global Ionosphere Map (IONEX) TEC grids
 * - FastAPI + PyTorch/XGBoost inference endpoint (/api/v1/predict)
 */

export const RISK_LEVELS = {
  LOW: 'Low Risk',
  MODERATE: 'Moderate Risk',
  HIGH: 'High Risk',
  VERY_HIGH: 'Very High Risk',
};

export const RISK_META = {
  [RISK_LEVELS.LOW]: {
    color: '#10b981',
    badgeClass: 'risk-low',
    shortLabel: 'Low',
    description: 'Nominal ionospheric gradient; standard GNSS positioning expected.',
  },
  [RISK_LEVELS.MODERATE]: {
    color: '#facc15',
    badgeClass: 'risk-moderate',
    shortLabel: 'Moderate',
    description: 'Elevated TEC variability; minor single-frequency positioning drift possible.',
  },
  [RISK_LEVELS.HIGH]: {
    color: '#f97316',
    badgeClass: 'risk-high',
    shortLabel: 'High',
    description: 'Strong ionospheric irregularities; elevated phase scintillation risk.',
  },
  [RISK_LEVELS.VERY_HIGH]: {
    color: '#ef4444',
    badgeClass: 'risk-very-high',
    shortLabel: 'Very High',
    description: 'Severe simulated disturbance; possible cycle slips and degraded accuracy.',
  },
};

export const MONITORED_REGIONS = [
  {
    id: 'india',
    name: 'India',
    subRegion: 'Bengaluru / Low-Latitude EIA Belt',
    lat: 20.5937,
    lng: 78.9629,
    radiusKm: 950,
    riskLevel: RISK_LEVELS.HIGH,
    signalReliability: 81.4,
    confidence: 87,
    tec: 64.2,
    s4Index: 0.58,
    baselineFactor: 0.68,
    summary: 'Equatorial Ionization Anomaly (EIA) crest induces elevated post-sunset TEC gradients (simulated).',
  },
  {
    id: 'north-america',
    name: 'North America',
    subRegion: 'Boulder / Mid-Latitude Sector',
    lat: 39.8283,
    lng: -98.5795,
    radiusKm: 1100,
    riskLevel: RISK_LEVELS.MODERATE,
    signalReliability: 91.2,
    confidence: 90,
    tec: 34.8,
    s4Index: 0.29,
    baselineFactor: 0.42,
    summary: 'Moderate mid-latitude geomagnetic coupling with occasional auroral boundary expansion (simulated).',
  },
  {
    id: 'europe',
    name: 'Europe',
    subRegion: 'Central & Western GNSS Corridor',
    lat: 50.1109,
    lng: 10.4515,
    radiusKm: 900,
    riskLevel: RISK_LEVELS.LOW,
    signalReliability: 97.6,
    confidence: 93,
    tec: 21.5,
    s4Index: 0.14,
    baselineFactor: 0.24,
    summary: 'Quiet ionospheric conditions across mid-latitude European reference stations (simulated).',
  },
  {
    id: 'australia',
    name: 'Australia',
    subRegion: 'Alice Springs / Southern Sector',
    lat: -25.2744,
    lng: 133.7751,
    radiusKm: 1000,
    riskLevel: RISK_LEVELS.LOW,
    signalReliability: 95.8,
    confidence: 91,
    tec: 26.4,
    s4Index: 0.19,
    baselineFactor: 0.28,
    summary: 'Stable southern mid-latitude electron density profile with low scintillation (simulated).',
  },
  {
    id: 'south-america',
    name: 'South America',
    subRegion: 'Brazil / South Atlantic Anomaly Zone',
    lat: -14.235,
    lng: -51.9253,
    radiusKm: 1150,
    riskLevel: RISK_LEVELS.VERY_HIGH,
    signalReliability: 69.5,
    confidence: 84,
    tec: 82.7,
    s4Index: 0.79,
    baselineFactor: 0.84,
    summary: 'Equatorial plasma bubbles + weakened geomagnetic field intensify GNSS phase fluctuations (simulated).',
  },
  {
    id: 'arctic',
    name: 'Arctic Corridor',
    subRegion: 'Svalbard / High-Latitude Auroral Oval',
    lat: 74.5,
    lng: 18.5,
    radiusKm: 800,
    riskLevel: RISK_LEVELS.HIGH,
    signalReliability: 78.9,
    confidence: 82,
    tec: 47.6,
    s4Index: 0.62,
    baselineFactor: 0.72,
    summary: 'High-latitude particle precipitation driving rapid phase scintillation events (simulated).',
  },
  {
    id: 'east-asia',
    name: 'East Asia',
    subRegion: 'Tokyo / Western Pacific Rim',
    lat: 35.6762,
    lng: 139.6503,
    radiusKm: 850,
    riskLevel: RISK_LEVELS.MODERATE,
    signalReliability: 89.4,
    confidence: 88,
    tec: 41.3,
    s4Index: 0.34,
    baselineFactor: 0.46,
    summary: 'Traveling ionospheric disturbances (TIDs) observed in simulated coastal arrays.',
  },
  {
    id: 'east-africa',
    name: 'East Africa',
    subRegion: 'Nairobi / Equatorial Crest',
    lat: 1.2921,
    lng: 36.8219,
    radiusKm: 850,
    riskLevel: RISK_LEVELS.VERY_HIGH,
    signalReliability: 72.1,
    confidence: 85,
    tec: 76.9,
    s4Index: 0.74,
    baselineFactor: 0.78,
    summary: 'Strong equatorial electrojet irregularity enhancing evening L-band fading (simulated).',
  },
];

export const OVERVIEW_STATS = [
  {
    id: 'activity',
    title: 'Current Ionospheric Activity',
    value: '48.6',
    unit: 'TECU (Sim)',
    status: 'Elevated',
    statusClass: 'risk-moderate',
    trend: '+6.2% vs 24h avg',
    trendDirection: 'down',
    iconName: 'Activity',
    accent: 'cyan',
  },
  {
    id: 'reliability',
    title: 'GNSS Signal Reliability',
    value: '86.4%',
    unit: 'Global Est.',
    status: 'Moderate Stability',
    statusClass: 'risk-moderate',
    trend: '-2.1% in EIA belt',
    trendDirection: 'down',
    iconName: 'Satellite',
    accent: 'blue',
  },
  {
    id: 'high-risk',
    title: 'High-Risk Regions',
    value: '4 / 8',
    unit: 'Monitored Zones',
    status: '2 High, 2 Very High',
    statusClass: 'risk-high',
    trend: '+1 zone since 18:00 UTC',
    trendDirection: 'down',
    iconName: 'AlertTriangle',
    accent: 'orange',
  },
  {
    id: 'confidence',
    title: 'Prediction Confidence',
    value: '87.5%',
    unit: 'Demo Model',
    status: 'Calibrated (Sim)',
    statusClass: 'risk-low',
    trend: '+1.8% sample fit',
    trendDirection: 'up',
    iconName: 'ShieldCheck',
    accent: 'violet',
  },
];

export const DASHBOARD_TIMELINE = {
  labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'],
  globalTec: [29, 24, 27, 36, 49, 58, 63, 54, 43],
  signalReliability: [95, 96, 95, 92, 87, 82, 79, 84, 89],
};

export const HISTORICAL_DATASETS = {
  '7d': {
    label: 'Last 7 Days (Simulated)',
    timeLabels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    tecTrend: [34, 39, 52, 67, 58, 45, 48],
    kpIndex: [2.1, 2.8, 4.3, 5.6, 4.7, 3.2, 3.6],
    reliabilityTrend: [94, 92, 86, 78, 83, 90, 88],
    regionalDisturbance: [64, 42, 21, 25, 81, 68, 44, 75],
    summary: {
      peakTec: '67.0 TECU (Day 4)',
      maxKp: '5.6 (G1 Minor Storm Sim)',
      avgReliability: '87.3%',
      mostAffected: 'South America & East Africa',
    },
  },
  '30d': {
    label: 'Last 30 Days (Simulated)',
    timeLabels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
    tecTrend: [38, 54, 49, 44],
    kpIndex: [2.7, 4.8, 3.9, 3.3],
    reliabilityTrend: [92, 82, 86, 89],
    regionalDisturbance: [58, 39, 19, 23, 76, 61, 40, 71],
    summary: {
      peakTec: '71.4 TECU (Wk 2)',
      maxKp: '6.1 (G2 Moderate Storm Sim)',
      avgReliability: '87.8%',
      mostAffected: 'South America (SAA Sector)',
    },
  },
  '90d': {
    label: 'Last 90 Days (Simulated)',
    timeLabels: ['Month 1', 'Month 2', 'Month 3'],
    tecTrend: [41, 56, 47],
    kpIndex: [3.1, 4.9, 3.7],
    reliabilityTrend: [90, 81, 87],
    regionalDisturbance: [60, 44, 22, 26, 79, 64, 43, 72],
    summary: {
      peakTec: '78.2 TECU (Month 2)',
      maxKp: '6.4 (Simulated Peak)',
      avgReliability: '86.0%',
      mostAffected: 'Equatorial & SAA Belts',
    },
  },
};

export const SIMULATED_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Elevated TEC Gradient — South America',
    desc: 'Simulated risk index reached 81% near the South Atlantic Anomaly corridor.',
    time: '4m ago',
    level: 'very-high',
  },
  {
    id: 'n2',
    title: 'Post-Sunset Scintillation Watch — India',
    desc: 'Demonstration model flags moderate-to-high L-band phase noise window.',
    time: '19m ago',
    level: 'high',
  },
  {
    id: 'n3',
    title: 'Telemetry Heartbeat (Simulated)',
    desc: 'Synthetic TEC stream refreshed across 8 reference monitoring zones.',
    time: '32m ago',
    level: 'low',
  },
];

const INDIA_STATE_PRESETS = [
  // 28 States
  ['Andhra Pradesh', 'State', 15.9129, 79.74, RISK_LEVELS.HIGH, 80.2, 87, 65.4, 0.59, 0.69, 'Low-latitude coastal ionosphere near Equatorial Ionization Anomaly crest (simulated).'],
  ['Arunachal Pradesh', 'State', 28.218, 94.7278, RISK_LEVELS.LOW, 94.8, 90, 27.1, 0.18, 0.27, 'Northeastern Himalayan sector with steady mid-to-low latitude TEC profile (simulated).'],
  ['Assam', 'State', 26.2006, 92.9376, RISK_LEVELS.MODERATE, 88.6, 89, 41.2, 0.34, 0.45, 'Brahmaputra valley sector showing moderate afternoon TEC buildup (simulated).'],
  ['Bihar', 'State', 25.0961, 85.3131, RISK_LEVELS.MODERATE, 87.9, 88, 43.8, 0.36, 0.48, 'Northern EIA transition belt with moderate evening electron density drift (simulated).'],
  ['Chhattisgarh', 'State', 21.2787, 81.8661, RISK_LEVELS.HIGH, 82.1, 86, 59.6, 0.52, 0.65, 'Central-eastern corridor within EIA peak zone during solar active hours (simulated).'],
  ['Goa', 'State', 15.2993, 74.124, RISK_LEVELS.HIGH, 80.7, 87, 64.1, 0.57, 0.68, 'Western Konkan coast exhibiting elevated post-sunset L-band scintillation (simulated).'],
  ['Gujarat', 'State', 22.2587, 71.1924, RISK_LEVELS.HIGH, 81.9, 88, 60.8, 0.54, 0.66, 'Western crest region experiencing strong diurnal TEC gradient (simulated).'],
  ['Haryana', 'State', 29.0588, 76.0856, RISK_LEVELS.LOW, 95.1, 92, 25.4, 0.17, 0.26, 'Northern plains sector with quiet background ionospheric electron density (simulated).'],
  ['Himachal Pradesh', 'State', 31.1048, 77.1734, RISK_LEVELS.LOW, 96.4, 93, 22.1, 0.14, 0.22, 'Western Himalayan zone with stable GNSS carrier phase tracking (simulated).'],
  ['Jharkhand', 'State', 23.6102, 85.2799, RISK_LEVELS.MODERATE, 86.5, 87, 47.5, 0.41, 0.51, 'Eastern plateau sector with moderate plasma irregularity sensitivity (simulated).'],
  ['Karnataka', 'State', 15.3173, 75.7139, RISK_LEVELS.VERY_HIGH, 73.4, 85, 76.8, 0.72, 0.81, 'Bengaluru / Deccan corridor near equatorial anomaly peak with high scintillation risk (simulated).'],
  ['Kerala', 'State', 10.8505, 76.2711, RISK_LEVELS.VERY_HIGH, 70.8, 84, 81.5, 0.78, 0.85, 'Equatorial electrojet belt driving severe evening L-band phase fluctuations (simulated).'],
  ['Madhya Pradesh', 'State', 22.9734, 78.6569, RISK_LEVELS.MODERATE, 86.8, 89, 46.2, 0.39, 0.5, 'Central Indian plateau along the northern slope of the EIA crest (simulated).'],
  ['Maharashtra', 'State', 19.7515, 75.7139, RISK_LEVELS.HIGH, 81.2, 88, 62.9, 0.56, 0.68, 'Deccan & Mumbai coastal zone with heightened evening TEC gradients (simulated).'],
  ['Manipur', 'State', 24.6637, 93.9063, RISK_LEVELS.MODERATE, 89.2, 88, 39.4, 0.31, 0.43, 'Eastern border hills showing moderate traveling ionospheric disturbances (simulated).'],
  ['Meghalaya', 'State', 25.467, 91.3662, RISK_LEVELS.MODERATE, 89.5, 89, 38.7, 0.3, 0.42, 'Shillong plateau monitoring zone with moderate diurnal TEC variation (simulated).'],
  ['Mizoram', 'State', 23.1645, 92.9376, RISK_LEVELS.MODERATE, 88.1, 87, 42.9, 0.35, 0.46, 'Southeastern hills near Tropic of Cancer showing moderate plasma drift (simulated).'],
  ['Nagaland', 'State', 26.1584, 94.5624, RISK_LEVELS.LOW, 93.6, 90, 29.8, 0.21, 0.31, 'Northeastern ridge with low scintillation probability (simulated).'],
  ['Odisha', 'State', 20.9517, 85.0985, RISK_LEVELS.HIGH, 81.6, 87, 61.3, 0.55, 0.67, 'Bay of Bengal coastal sector experiencing elevated post-sunset TEC spikes (simulated).'],
  ['Punjab', 'State', 31.1471, 75.3412, RISK_LEVELS.LOW, 95.8, 92, 23.6, 0.15, 0.24, 'Northwestern plains with nominal GNSS positioning stability (simulated).'],
  ['Rajasthan', 'State', 27.0238, 74.2179, RISK_LEVELS.MODERATE, 90.4, 90, 36.5, 0.28, 0.4, 'Western arid plains exhibiting moderate daytime photo-ionization (simulated).'],
  ['Sikkim', 'State', 27.533, 88.5122, RISK_LEVELS.LOW, 95.3, 91, 24.8, 0.16, 0.25, 'Eastern Himalayan corridor with quiet ionospheric electron content (simulated).'],
  ['Tamil Nadu', 'State', 11.1271, 78.6569, RISK_LEVELS.VERY_HIGH, 71.2, 85, 80.4, 0.77, 0.84, 'Southern geomagnetic equator sector prone to equatorial plasma bubbles (simulated).'],
  ['Telangana', 'State', 18.1124, 79.0193, RISK_LEVELS.HIGH, 79.4, 87, 66.8, 0.61, 0.71, 'Hyderabad / Deccan GNSS sector under strong EIA crest influence (simulated).'],
  ['Tripura', 'State', 23.9408, 91.9882, RISK_LEVELS.MODERATE, 88.4, 88, 41.8, 0.34, 0.45, 'Eastern sector showing moderate evening TEC enhancements (simulated).'],
  ['Uttar Pradesh', 'State', 26.8467, 80.9462, RISK_LEVELS.MODERATE, 89.7, 90, 38.2, 0.31, 0.42, 'Gangetic plains transition zone with moderate ionospheric variability (simulated).'],
  ['Uttarakhand', 'State', 30.0668, 79.0193, RISK_LEVELS.LOW, 96.1, 92, 22.9, 0.15, 0.23, 'Central Himalayan belt with high GNSS signal reliability (simulated).'],
  ['West Bengal', 'State', 22.9868, 87.855, RISK_LEVELS.HIGH, 82.5, 87, 58.9, 0.51, 0.64, 'Deltaic eastern sector impacted by northern EIA crest gradients (simulated).'],
  // 8 Union Territories
  ['Andaman and Nicobar Islands', 'Union Territory', 11.7401, 92.6586, RISK_LEVELS.VERY_HIGH, 70.1, 83, 82.9, 0.8, 0.86, 'Bay of Bengal equatorial island chain with intense L-band scintillation risk (simulated).'],
  ['Chandigarh', 'Union Territory', 30.7333, 76.7794, RISK_LEVELS.LOW, 95.9, 92, 23.2, 0.15, 0.24, 'Northern foothills UT with stable GNSS reference conditions (simulated).'],
  ['Dadra and Nagar Haveli and Daman and Diu', 'Union Territory', 20.1809, 73.0169, RISK_LEVELS.HIGH, 81.5, 87, 61.9, 0.55, 0.67, 'Western coastal UT subject to elevated post-sunset TEC gradients (simulated).'],
  ['Delhi', 'Union Territory', 28.7041, 77.1025, RISK_LEVELS.LOW, 94.2, 91, 27.6, 0.19, 0.29, 'National Capital Region station showing predominantly nominal signal quality (simulated).'],
  ['Jammu and Kashmir', 'Union Territory', 33.7782, 76.5762, RISK_LEVELS.LOW, 94.6, 90, 25.9, 0.18, 0.28, 'Northern Himalayan corridor with low equatorial scintillation impact (simulated).'],
  ['Ladakh', 'Union Territory', 34.1526, 77.5771, RISK_LEVELS.MODERATE, 91.2, 88, 33.4, 0.26, 0.37, 'High-altitude trans-Himalayan UT sensitive to geomagnetic storm coupling (simulated).'],
  ['Lakshadweep', 'Union Territory', 10.5667, 72.6417, RISK_LEVELS.VERY_HIGH, 69.8, 83, 83.4, 0.81, 0.87, 'Arabian Sea equatorial archipelago experiencing strong plasma bubble fading (simulated).'],
  ['Puducherry', 'Union Territory', 11.9416, 79.8083, RISK_LEVELS.VERY_HIGH, 71.9, 85, 79.2, 0.75, 0.83, 'Coromandel coast UT near geomagnetic dip equator (simulated).'],
];

export const INDIA_STATES_DATA = INDIA_STATE_PRESETS.map(
  ([
    name,
    adminType,
    lat,
    lng,
    riskLevel,
    signalReliability,
    confidence,
    tec,
    s4Index,
    baselineFactor,
    summary,
  ]) => ({
    id: `in-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
    name,
    adminType,
    subRegion: `${adminType} • India`,
    lat,
    lng,
    radiusKm: 180,
    riskLevel,
    signalReliability,
    confidence,
    tec,
    s4Index,
    baselineFactor,
    summary,
  })
);

/**
 * Generates simulated telemetry defaults for a user-added custom map location.
 * Explicitly marked as simulated demonstration data.
 */
export function createCustomRegion({ name, subRegion, lat, lng, riskLevel }) {
  const safeLat = Math.max(-85, Math.min(85, Number(lat)));
  const safeLng = Math.max(-180, Math.min(180, Number(lng)));
  const level = RISK_META[riskLevel] ? riskLevel : RISK_LEVELS.MODERATE;

  const presetByRisk = {
    [RISK_LEVELS.LOW]: {
      signalReliability: 96.2,
      confidence: 91,
      tec: 23.4,
      s4Index: 0.16,
      baselineFactor: 0.25,
    },
    [RISK_LEVELS.MODERATE]: {
      signalReliability: 89.5,
      confidence: 88,
      tec: 39.2,
      s4Index: 0.33,
      baselineFactor: 0.45,
    },
    [RISK_LEVELS.HIGH]: {
      signalReliability: 79.8,
      confidence: 85,
      tec: 61.5,
      s4Index: 0.57,
      baselineFactor: 0.69,
    },
    [RISK_LEVELS.VERY_HIGH]: {
      signalReliability: 70.4,
      confidence: 83,
      tec: 79.6,
      s4Index: 0.76,
      baselineFactor: 0.83,
    },
  };

  const metrics = presetByRisk[level];
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return {
    id: `custom-${slug || 'node'}-${Date.now()}`,
    name: name.trim(),
    subRegion: subRegion?.trim() || 'Custom Monitoring Sector',
    lat: Number(safeLat.toFixed(4)),
    lng: Number(safeLng.toFixed(4)),
    radiusKm: 750,
    riskLevel: level,
    ...metrics,
    isCustom: true,
    summary: `User-added custom monitoring point at ${safeLat.toFixed(2)}°, ${safeLng.toFixed(2)}° using simulated ${level.toLowerCase()} baseline parameters.`,
  };
}

/**
 * Generates a deterministic demonstration prediction for a selected region and timestamp.
 * Explicitly labeled as a synthetic demonstration heuristic (not a validated physics/ML model).
 */
export function runDemoPrediction(regionId, dateTimeValue, regionsList = MONITORED_REGIONS) {
  const region =
    regionsList.find((r) => r.id === regionId) ||
    INDIA_STATES_DATA.find((r) => r.id === regionId || r.name.toLowerCase() === String(regionId || '').toLowerCase()) ||
    MONITORED_REGIONS.find((r) => r.id === regionId) ||
    regionsList[0] ||
    INDIA_STATES_DATA[0] ||
    MONITORED_REGIONS[0];
  const parsedDate = dateTimeValue ? new Date(dateTimeValue) : new Date();
  const safeDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

  const hour = safeDate.getHours();
  const dayOfMonth = safeDate.getDate();

  // Diurnal curve peaks between 14:00 and 22:00 local-ish demo hours
  const diurnalWave = Math.sin(((hour - 6) / 24) * Math.PI * 2);
  const solarCycleJitter = ((dayOfMonth * 7 + region.name.length * 13) % 15) - 7;

  const rawScore = Math.round(
    region.baselineFactor * 74 + diurnalWave * 16 + solarCycleJitter
  );
  const riskProbability = Math.max(10, Math.min(95, rawScore));

  let disturbanceLevel = RISK_LEVELS.LOW;
  if (riskProbability >= 75) {
    disturbanceLevel = RISK_LEVELS.VERY_HIGH;
  } else if (riskProbability >= 52) {
    disturbanceLevel = RISK_LEVELS.HIGH;
  } else if (riskProbability >= 30) {
    disturbanceLevel = RISK_LEVELS.MODERATE;
  }

  const estimatedReliability = Math.max(
    55,
    Math.min(99, Math.round((100 - riskProbability * 0.36) * 10) / 10)
  );
  const confidenceScore = Math.max(
    74,
    Math.min(95, Math.round(92 - Math.abs(diurnalWave) * 6 - (riskProbability > 75 ? 4 : 0)))
  );
  const predictedTec = Math.round((18 + riskProbability * 0.78) * 10) / 10;
  const scintillationIndex = Math.round((0.08 + (riskProbability / 100) * 0.78) * 100) / 100;

  // Build 12-hour forecast trajectory for chart display
  const hourlyLabels = [];
  const hourlyRiskSeries = [];
  const hourlyReliabilitySeries = [];
  for (let offset = 0; offset <= 10; offset += 2) {
    const h = (hour + offset) % 24;
    const label = `${String(h).padStart(2, '0')}:00`;
    const wave = Math.sin(((h - 6) / 24) * Math.PI * 2);
    const pointRisk = Math.max(
      8,
      Math.min(96, Math.round(region.baselineFactor * 74 + wave * 16 + solarCycleJitter * 0.7))
    );
    const pointRel = Math.max(55, Math.min(99, Math.round(100 - pointRisk * 0.36)));
    hourlyLabels.push(label);
    hourlyRiskSeries.push(pointRisk);
    hourlyReliabilitySeries.push(pointRel);
  }

  return {
    region,
    timestamp: safeDate.toISOString(),
    riskProbability,
    disturbanceLevel,
    estimatedReliability,
    confidenceScore,
    predictedTec,
    scintillationIndex,
    hourlyLabels,
    hourlyRiskSeries,
    hourlyReliabilitySeries,
    factors: [
      {
        label: 'Regional Geomagnetic Profile',
        impact: region.baselineFactor >= 0.65 ? 'High Sensitivity' : region.baselineFactor >= 0.4 ? 'Moderate' : 'Low',
      },
      {
        label: 'Diurnal Ionization Window',
        impact: diurnalWave > 0.25 ? 'Peak Photo-Ionization / Post-Sunset' : 'Quiescent Window',
      },
      {
        label: 'Synthetic Kp Perturbation',
        impact: `Kp ${(2.2 + (riskProbability / 100) * 3.8).toFixed(1)} (Demo Input)`,
      },
    ],
    disclaimer:
      'Generated by IonoGuard’s demonstration heuristic using sample parameters — not a scientifically validated forecasting model.',
  };
}
