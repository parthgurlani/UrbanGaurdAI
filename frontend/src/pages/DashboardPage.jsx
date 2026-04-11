import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

const sidebarMenu = [
  {
    id: 'satellite',
    label: 'Satellite Layers',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: 'ai-filters',
    label: 'AI Filters',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
    ),
    active: true,
  },
  {
    id: 'temporal',
    label: 'Temporal Slider',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: 'anomaly',
    label: 'Anomaly Detection',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    id: 'export',
    label: 'Export Data',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
];

const varianceData = [
  {
    id: 'UX-8921',
    type: 'New Infrastructure Development',
    area: '12,420 m²',
    severity: 'MODERATE',
    severityClass: 'badge-moderate',
    status: 'VALIDATED',
    statusClass: 'status-validated',
  },
  {
    id: 'UX-8944',
    type: 'Deforestation Cluster (Illegal)',
    area: '2,105 m²',
    severity: 'CRITICAL',
    severityClass: 'badge-critical',
    status: 'PENDING',
    statusClass: 'status-pending',
  },
  {
    id: 'UX-9012',
    type: 'Soil Erosion - River Basin',
    area: '840 m²',
    severity: 'LOW',
    severityClass: 'badge-low',
    status: 'VALIDATED',
    statusClass: 'status-validated',
  },
];

const navLinks = [
  { label: 'Dashboard', href: '#' },
  { label: 'Map View', href: '#' },
  { label: 'Change Detection', href: '#', active: true },
  { label: 'Reports', href: '#' },
  { label: 'Compliance Rules', href: '#' },
];

export default function DashboardPage() {
  const [complianceToggles, setComplianceToggles] = useState({
    waterfront: true,
    tree: false,
    zoning: true,
  });

  const toggleCompliance = (key) => {
    setComplianceToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="relative z-10" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <nav
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(10,10,15,0.95)',
          backdropFilter: 'blur(20px)',
          padding: '0 24px',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Link
            to="/"
            style={{
              fontSize: '16px',
              fontWeight: 800,
              color: '#00f0ff',
              fontStyle: 'italic',
              textDecoration: 'none',
            }}
          >
            UrbanGuard AI
          </Link>
          <div style={{ display: 'flex', gap: '24px' }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: link.active ? '#00f0ff' : 'rgba(255,255,255,0.5)',
                  textDecoration: link.active ? 'underline' : 'none',
                  textUnderlineOffset: '8px',
                  textDecorationColor: '#00f0ff',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => {
                  if (!link.active) e.target.style.color = 'rgba(255,255,255,0.8)';
                }}
                onMouseLeave={(e) => {
                  if (!link.active) e.target.style.color = 'rgba(255,255,255,0.5)';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Bell icon */}
          <button
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              padding: '6px',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          {/* Avatar */}
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00f0ff, #0080ff)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 700,
              color: '#000',
              cursor: 'pointer',
            }}
          >
            U
          </div>
        </div>
      </nav>

      {/* Main Layout — Sidebar + Content */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* Left Sidebar */}
        <aside
          style={{
            width: '180px',
            minWidth: '180px',
            borderRight: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(10,10,15,0.9)',
            display: 'flex',
            flexDirection: 'column',
            padding: '20px 0',
          }}
        >
          {/* Project Info */}
          <div style={{ padding: '0 16px', marginBottom: '20px' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#00f0ff' }}>
              Project Alpha
            </p>
            <p style={{ fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>
              Active Surveillance
            </p>
          </div>

          {/* New Analysis Button */}
          <div style={{ padding: '0 16px', marginBottom: '24px' }}>
            <button
              style={{
                width: '100%',
                padding: '10px 16px',
                background: 'linear-gradient(135deg, #00f0ff, #00d4e0)',
                border: 'none',
                borderRadius: '8px',
                color: '#000',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                justifyContent: 'center',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New Analysis
            </button>
          </div>

          {/* Menu Items */}
          <div style={{ flex: 1 }}>
            {sidebarMenu.map((item) => (
              <button
                key={item.id}
                style={{
                  width: '100%',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'none',
                  border: 'none',
                  borderLeft: item.active ? '3px solid #00f0ff' : '3px solid transparent',
                  color: item.active ? '#00f0ff' : 'rgba(255,255,255,0.4)',
                  fontSize: '12px',
                  fontWeight: item.active ? 600 : 400,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'left',
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          {/* Bottom items */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px', marginTop: '12px' }}>
            {[
              {
                label: 'Settings',
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                ),
              },
              {
                label: 'Support',
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                ),
              },
            ].map((item) => (
              <button
                key={item.label}
                style={{
                  width: '100%',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'none',
                  border: 'none',
                  borderLeft: '3px solid transparent',
                  color: 'rgba(255,255,255,0.35)',
                  fontSize: '12px',
                  fontWeight: 400,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                Change Detection
              </h1>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, maxWidth: '500px' }}>
                Autonomous visual comparison between{' '}
                <span style={{ color: '#00f0ff' }}>March 2023</span> and{' '}
                <span style={{ color: '#00f0ff' }}>Current Orbit</span>{' '}
                telemetry. AI detected 4 critical environmental variances.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                style={{
                  padding: '10px 20px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Export PDF
              </button>
              <button
                style={{
                  padding: '10px 20px',
                  background: 'transparent',
                  border: '1px solid #00f0ff',
                  borderRadius: '8px',
                  color: '#00f0ff',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                Share Report
              </button>
            </div>
          </div>

          {/* Map + Right Panels */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: '16px', marginBottom: '32px' }}>
            {/* Map Comparison View */}
            <div
              style={{
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(8,8,16,0.7)',
                overflow: 'hidden',
                position: 'relative',
                minHeight: '400px',
              }}
            >
              {/* Time labels */}
              <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 5 }}>
                <span
                  style={{
                    padding: '6px 16px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#fff',
                  }}
                >
                  T-0: Mar 2023
                </span>
              </div>
              <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 5 }}>
                <span
                  style={{
                    padding: '6px 16px',
                    background: 'rgba(0,240,255,0.12)',
                    border: '1px solid rgba(0,240,255,0.3)',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#00f0ff',
                  }}
                >
                  T-Now: Live Orbit
                </span>
              </div>

              {/* Grid overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                  zIndex: 1,
                }}
              />

              {/* Comparison divider */}
              <div className="comparison-divider">
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#00f0ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 15,
                    boxShadow: '0 0 20px rgba(0,240,255,0.4)',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3">
                    <polyline points="7 15 12 20 17 15" />
                    <polyline points="7 9 12 4 17 9" />
                  </svg>
                </div>
              </div>

              {/* Annotation — Urban Growth */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{
                  position: 'absolute',
                  top: '30%',
                  right: '35%',
                  zIndex: 5,
                  padding: '8px 14px',
                  background: 'rgba(0,240,255,0.15)',
                  border: '1px solid rgba(0,240,255,0.4)',
                  borderRadius: '8px',
                  textAlign: 'center',
                }}
              >
                <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#00f0ff' }}>
                  Urban Growth
                </p>
                <p style={{ fontSize: '12px', fontWeight: 600, color: '#fff' }}>+12,400 sq.m</p>
              </motion.div>

              {/* Annotation — Vegetation Loss */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                style={{
                  position: 'absolute',
                  bottom: '20%',
                  right: '25%',
                  zIndex: 5,
                  padding: '8px 14px',
                  background: 'rgba(255,77,77,0.15)',
                  border: '1px solid rgba(255,77,77,0.4)',
                  borderRadius: '8px',
                  textAlign: 'center',
                  width: '140px',
                }}
              >
                <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ff6b6b' }}>
                  Vegetation Loss
                </p>
                <p style={{ fontSize: '12px', fontWeight: 600, color: '#fff' }}>-4.2% Density</p>
              </motion.div>

              {/* Subtle satellite texture hint */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(20,40,60,0.4) 0%, rgba(10,20,30,0.2) 50%, rgba(15,30,20,0.3) 100%)',
                  zIndex: 0,
                }}
              />
            </div>

            {/* Right Panels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Compliance Logic */}
              <div
                style={{
                  padding: '20px',
                  borderRadius: '14px',
                  background: 'rgba(12,12,20,0.8)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <h3 style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '16px' }}>
                  Compliance Logic
                </h3>
                {[
                  { key: 'waterfront', label: 'Waterfront Buffer (50m)' },
                  { key: 'tree', label: 'Protected Tree Density' },
                  { key: 'zoning', label: 'Zoning Height Limit' },
                ].map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '12px',
                    }}
                  >
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{item.label}</span>
                    <div
                      className={`toggle-switch ${complianceToggles[item.key] ? 'active' : ''}`}
                      onClick={() => toggleCompliance(item.key)}
                    />
                  </div>
                ))}
              </div>

              {/* Policy Breach */}
              <div
                style={{
                  padding: '16px',
                  borderRadius: '14px',
                  background: 'rgba(12,12,20,0.8)',
                  border: '1px solid rgba(255,170,0,0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span style={{ color: '#ffaa00', fontSize: '14px' }}>⚠</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#ffaa00' }}>
                    Policy Breach
                  </span>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                  New structure detected within 32m of central water body. Violates Rule 12-B.
                </p>
              </div>

              {/* Orbital Data */}
              <div
                style={{
                  padding: '20px',
                  borderRadius: '14px',
                  background: 'rgba(12,12,20,0.8)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <h3 style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '16px' }}>
                  Orbital Data
                </h3>
                <div style={{ display: 'flex', gap: '24px' }}>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>
                      Satellite
                    </p>
                    <p style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>Sentinel-2B</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>
                      Resolution
                    </p>
                    <p style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>0.5m / px</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Variance Report */}
          <div style={{ marginBottom: '32px' }}>
            {/* Separator line */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(0,240,255,0.15)' }} />
              <h2 style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#fff', whiteSpace: 'nowrap' }}>
                Detailed Variance Report
              </h2>
              <div style={{ flex: 1, height: '1px', background: 'rgba(0,240,255,0.15)' }} />
            </div>

            {/* Table */}
            <div
              style={{
                borderRadius: '14px',
                background: 'rgba(12,12,20,0.6)',
                border: '1px solid rgba(255,255,255,0.06)',
                overflow: 'hidden',
              }}
            >
              {/* Table Header */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '120px 1fr 120px 100px 100px 60px',
                  padding: '14px 24px',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  background: 'rgba(255,255,255,0.02)',
                }}
              >
                {['Detection ID', 'Change Type', 'Total Area', 'Severity', 'Status', 'Action'].map((col) => (
                  <span
                    key={col}
                    style={{
                      fontSize: '9px',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.3)',
                    }}
                  >
                    {col}
                  </span>
                ))}
              </div>

              {/* Table Rows */}
              {varianceData.map((row, i) => (
                <motion.div
                  key={row.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '120px 1fr 120px 100px 100px 60px',
                    padding: '16px 24px',
                    borderBottom: i < varianceData.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    alignItems: 'center',
                    transition: 'background 0.2s',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#00f0ff', fontFamily: 'monospace' }}>
                    {row.id}
                  </span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: row.severityClass === 'badge-critical' ? '#ff4d4d' : row.severityClass === 'badge-moderate' ? '#ffaa00' : '#00c896', display: 'inline-block' }} />
                    {row.type}
                  </span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>{row.area}</span>
                  <span className={`badge ${row.severityClass}`}>{row.severity}</span>
                  <span style={{ fontSize: '11px', fontWeight: 600 }} className={row.statusClass}>
                    ● {row.status}
                  </span>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'rgba(255,255,255,0.3)',
                      cursor: 'pointer',
                      padding: '4px',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer variant="dashboard" />
    </div>
  );
}
