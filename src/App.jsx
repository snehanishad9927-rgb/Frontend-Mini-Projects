import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import LiveMonitoring from './pages/LiveMonitoring';
import RiskPrediction from './pages/RiskPrediction';
import GlobalMapPage from './pages/GlobalMap';
import HistoricalAnalysis from './pages/HistoricalAnalysis';
import About from './pages/About';
import { INDIA_STATES_DATA } from './data/sampleData';

const CUSTOM_REGIONS_STORAGE_KEY = 'ionoguard_custom_regions_v1';

function loadCustomRegions() {
  try {
    const raw = localStorage.getItem(CUSTOM_REGIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRegionId, setSelectedRegionId] = useState(null);
  const [customRegions, setCustomRegions] = useState(loadCustomRegions);
  const [statePredictionOverrides, setStatePredictionOverrides] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_REGIONS_STORAGE_KEY,
        JSON.stringify(customRegions)
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [customRegions]);

  const allRegions = useMemo(() => {
    const mergedStates = INDIA_STATES_DATA.map((state) => {
      const override = statePredictionOverrides[state.id];
      return override ? { ...state, ...override } : state;
    });
    return [...mergedStates, ...customRegions];
  }, [statePredictionOverrides, customRegions]);

  const handleAddRegion = (newRegion) => {
    setCustomRegions((prev) => [...prev, newRegion]);
  };

  const handleRemoveRegion = (regionId) => {
    setCustomRegions((prev) => prev.filter((r) => r.id !== regionId));
    if (selectedRegionId === regionId) {
      setSelectedRegionId(null);
    }
  };

  const handlePredictionGenerated = (prediction) => {
    if (!prediction?.region?.id) return;
    const id = prediction.region.id;
    setSelectedRegionId(id);
    setStatePredictionOverrides((prev) => ({
      ...prev,
      [id]: {
        riskLevel: prediction.disturbanceLevel,
        riskProbability: prediction.riskProbability,
        signalReliability: prediction.estimatedReliability,
        confidence: prediction.confidenceScore,
        tec: prediction.predictedTec,
        s4Index: prediction.scintillationIndex,
      },
    }));
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="app-main">
          <Navbar
            onMenuClick={() => setSidebarOpen(true)}
            onSelectRegion={(id) => setSelectedRegionId(id)}
            regions={allRegions}
          />

          <main className="app-content">
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    regions={allRegions}
                    selectedRegionId={selectedRegionId}
                    onSelectRegion={(id) => setSelectedRegionId(id)}
                  />
                }
              />
              <Route
                path="/monitoring"
                element={<LiveMonitoring regions={allRegions} />}
              />
              <Route
                path="/prediction"
                element={
                  <RiskPrediction
                    regions={allRegions}
                    onPredictionGenerated={handlePredictionGenerated}
                  />
                }
              />
              <Route
                path="/map"
                element={
                  <GlobalMapPage
                    regions={allRegions}
                    selectedRegionId={selectedRegionId}
                    onSelectRegion={(id) => setSelectedRegionId(id)}
                    onAddRegion={handleAddRegion}
                    onRemoveRegion={handleRemoveRegion}
                  />
                }
              />
              <Route path="/historical" element={<HistoricalAnalysis />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
