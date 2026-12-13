import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Clock,
  Menu,
  Radio,
  Search,
  User,
} from 'lucide-react';
import {
  MONITORED_REGIONS,
  RISK_META,
  SIMULATED_NOTIFICATIONS,
} from '../data/sampleData';

const PAGE_TITLES = {
  '/': {
    title: 'Overview',
    subtitle: 'Global GNSS reliability & ionospheric disturbance summary',
  },
  '/monitoring': {
    title: 'Live Monitoring',
    subtitle: 'Simulated real-time TEC & solar activity stream',
  },
  '/prediction': {
    title: 'Risk Prediction',
    subtitle: 'Demonstration disturbance forecast & confidence calculator',
  },
  '/map': {
    title: 'Global Map',
    subtitle: 'Interactive Leaflet & OpenStreetMap regional risk explorer',
  },
  '/historical': {
    title: 'Historical Analysis',
    subtitle: 'Temporal ionospheric trends & regional comparisons',
  },
  '/about': {
    title: 'About IonoGuard',
    subtitle: 'Project objectives, methodology & scientific limitations',
  },
};

function Navbar({ onMenuClick, onSelectRegion, regions = MONITORED_REGIONS }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [now, setNow] = useState(() => new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navRightRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRightRef.current && !navRightRef.current.contains(e.target)) {
        setShowSearch(false);
        setShowNotif(false);
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentMeta = PAGE_TITLES[location.pathname] || PAGE_TITLES['/'];

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return regions.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.subRegion.toLowerCase().includes(q) ||
        r.riskLevel.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery, regions]);

  const formattedClock = now.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const handleChooseRegion = (region) => {
    setSearchQuery('');
    setShowSearch(false);
    if (onSelectRegion) {
      onSelectRegion(region.id);
    }
    navigate('/map');
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="topbar-logo-compact">
          <Radio size={18} color="#22d3ee" />
          <span>IonoGuard</span>
        </div>

        <div className="topbar-page-meta">
          <span className="topbar-page-title">{currentMeta.title}</span>
          <span className="topbar-page-sub">{currentMeta.subtitle}</span>
        </div>
      </div>

      <div className="topbar-right" ref={navRightRef}>
        <div className="topbar-search-wrap">
          <Search size={15} className="topbar-search-icon" />
          <input
            type="text"
            className="topbar-search-input"
            placeholder="Search region or risk..."
            value={searchQuery}
            onFocus={() => setShowSearch(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearch(true);
            }}
            aria-label="Search monitored regions"
          />
          {showSearch && searchQuery.trim() !== '' && (
            <div className="topbar-search-results">
              {searchMatches.length === 0 ? (
                <div style={{ padding: '8px 10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  No matching regions found.
                </div>
              ) : (
                searchMatches.map((region) => (
                  <button
                    key={region.id}
                    type="button"
                    className="search-result-item"
                    onClick={() => handleChooseRegion(region)}
                  >
                    <div>
                      <div style={{ fontWeight: 600 }}>{region.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        {region.subRegion}
                      </div>
                    </div>
                    <span className={`risk-badge ${RISK_META[region.riskLevel].badgeClass}`}>
                      {RISK_META[region.riskLevel].shortLabel}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="topbar-clock" title="Local workstation date and time">
          <Clock size={14} color="#22d3ee" />
          <span>{formattedClock}</span>
        </div>

        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="topbar-icon-btn"
            aria-label="View simulated alerts"
            onClick={() => {
              setShowNotif((prev) => !prev);
              setShowProfile(false);
            }}
          >
            <Bell size={18} />
            <span className="notif-badge" />
          </button>

          {showNotif && (
            <div className="popover-panel">
              <div className="popover-header">
                <span>Simulated Alerts</span>
                <span className="sim-pill">Demo</span>
              </div>
              {SIMULATED_NOTIFICATIONS.map((item) => (
                <div key={item.id} className="notif-item">
                  <div className="notif-item-title">{item.title}</div>
                  <div className="notif-item-desc">{item.desc}</div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '4px' }}
                  >
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="topbar-icon-btn"
            aria-label="User profile"
            onClick={() => {
              setShowProfile((prev) => !prev);
              setShowNotif(false);
            }}
          >
            <User size={18} />
          </button>

          {showProfile && (
            <div className="popover-panel" style={{ width: '240px' }}>
              <div className="popover-header">
                <span>Research Operator</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Role:</strong> GNSS Systems Analyst
                </div>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Mode:</strong> Simulation Prototype
                </div>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Version:</strong> IonoGuard v1.0
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
