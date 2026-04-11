import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Link } from 'react-router-dom';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: '100px', paddingBottom: '80px', width: '100%', maxWidth: '100vw' }}
    >
      <div className="relative z-10 w-full text-center" style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}>
        {/* Status badge */}
        <motion.div
          {...fadeUp(0.2)}
          whileHover={{ scale: 1.05, y: -2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 22px',
            borderRadius: '28px',
            border: '1.5px solid rgba(0,240,255,0.2)',
            background: 'rgba(0,240,255,0.08)',
            marginBottom: '40px',
            cursor: 'default',
          }}
        >
          <span style={{ position: 'relative', display: 'flex', width: '8px', height: '8px' }}>
            <span style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', background: 'rgba(0,240,255,0.6)', animation: 'pulse-ring 2s ease-out infinite' }} />
            <span style={{ position: 'relative', width: '8px', height: '8px', borderRadius: '50%', background: '#00f0ff' }} />
          </span>
          <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(0,240,255,0.7)' }}>
            Celestial Observer Protocol Active
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1 {...fadeUp(0.4)} className="text-glow" style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span
            style={{
              fontSize: 'clamp(42px, 7vw, 84px)',
              fontWeight: 800,
              lineHeight: 1.1,
              color: '#fff',
              letterSpacing: '-0.02em',
            }}
          >
            Real Intelligence,
          </span>
          <span
            style={{
              fontSize: 'clamp(42px, 7vw, 84px)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <span style={{ color: '#fff' }}>Orbital</span>
            <span className="text-gradient-cyan" style={{ fontStyle: 'italic', fontWeight: 900 }}>Logic.</span>
          </span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          {...fadeUp(0.5)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', margin: '32px 0 24px' }}
        >
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, rgba(0,240,255,0.4))' }} />
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00f0ff', boxShadow: '0 0 10px rgba(0,240,255,0.6)' }} />
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to left, transparent, rgba(0,240,255,0.4))' }} />
        </motion.div>

        {/* Description */}
        <motion.p
          {...fadeUp(0.6)}
          style={{
            fontSize: '16px',
            lineHeight: 1.9,
            color: 'rgba(255,255,255,0.5)',
            maxWidth: '580px',
            margin: '0 auto 48px',
            fontWeight: 400,
          }}
        >
          Our AI-driven change detection systems provide satellite-driven
          geospatial intelligence at orbit-level fidelity, delivering critical data
          insights and real-time analysis for any location on Earth.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          {...fadeUp(0.8)}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px' }}
        >
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(0,240,255,0.3)' }}
              whileTap={{ scale: 0.96 }}
              className="btn-cyan"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              Explore Map
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </motion.button>
          </Link>
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.04, borderColor: 'rgba(0,240,255,0.4)' }}
              whileTap={{ scale: 0.96 }}
              className="btn-outline"
            >
              Get Started
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats row centered below buttons */}
        <motion.div
          {...fadeUp(1.0)}
          style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '142', label: 'Active Satellites', icon: '◎' },
            { value: '2.4B', label: 'Data Points Daily', icon: '⬡' },
            { value: '<40ms', label: 'Response Time', icon: '◈' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass glow-border"
              style={{
                padding: '24px 32px',
                borderRadius: '16px',
                textAlign: 'center',
                minWidth: '160px',
                cursor: 'default',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(0,240,255,0.02))',
                position: 'relative',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(0,240,255,0.05), transparent)', borderRadius: '16px', pointerEvents: 'none' }} />
              <p style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(0,240,255,0.6)', marginBottom: '12px', fontWeight: 700 }}>{stat.icon}</p>
              <p style={{ fontSize: '28px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', textShadow: '0 0 20px rgba(0,240,255,0.1)' }}>{stat.value}</p>
              <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginTop: '8px' }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '8px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <div style={{ width: '1px', height: '20px', background: 'linear-gradient(to bottom, rgba(0,240,255,0.3), transparent)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
