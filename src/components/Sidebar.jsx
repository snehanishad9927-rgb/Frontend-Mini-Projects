import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Cpu,
  Globe,
  Info,
  LayoutDashboard,
  Radio,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/monitoring', label: 'Live Monitoring', icon: Activity },
  { to: '/prediction', label: 'Risk Prediction', icon: Cpu },
  { to: '/map', label: 'Global Map', icon: Globe },
  { to: '/historical', label: 'Historical Analysis', icon: BarChart3 },
  { to: '/about', label: 'About IonoGuard', icon: Info },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div>
          <div className="sidebar-brand">
            <div className="brand-mark">
              <div className="brand-orb">
                <Radio size={20} />
              </div>
              <div>
                <div className="brand-title">IonoGuard</div>
                <div className="brand-subtitle">GNSS Risk Intel</div>
              </div>
            </div>

            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="sidebar-nav-label">Mission Console</div>
          <nav className="sidebar-nav">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-title">
            <span className="sim-dot" />
            Simulation Sandbox
          </div>
          <p className="sidebar-footer-text">
            Telemetry and forecasts use synthetic sample data. Architecture is ready for NOAA SWPC &amp; IGS API integration.
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
