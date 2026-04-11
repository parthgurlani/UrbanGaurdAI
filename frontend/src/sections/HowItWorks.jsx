import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const pipelineSteps = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
    title: 'Upload Data',
    desc: 'Ingest your existing 2D data or specify satellite-tracked to a scan-ready setting station.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6M9 12h6M9 15h4" />
      </svg>
    ),
    title: 'AI Detection',
    desc: 'Run powerful AI over each scene to identify change patterns or detect issues with precision.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Change Analysis',
    desc: 'Responsive tracking metrics — validate change datasets via AI-first classification methodology.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    title: 'Resolution Report',
    desc: 'Export automated PDF or JSON datasets for regulatory filing and historical tracking.',
  },
];

const instruments = [
  {
    title: 'AI Detection Engine',
    desc: 'Proprietary vision models trained on 100M+ of spectroscopy satellite imagery for photolumics-scale capabilities.',
    features: ['Multi-spectral Micro-level Identification', 'Automated Confidence Scoring'],
    badge: 'AI',
    badgeColor: '#00f0ff',
  },
  {
    title: 'Multi-Spectral Layers',
    desc: 'Access to NIR, SWIR, and Thermal IR layers on a single vegetation+ model, radar data, soil moisture analysis.',
    features: ['Real-Time Vegetation Indices', '3D Anomaly & Water Deficiency'],
    badge: null,
  },
  {
    title: 'Real-time Alerts',
    desc: 'Receive your staff notice the moment an anomaly is detected within your orbital surveillance pipeline.',
    features: ['Multi-team Prioritized Notifications', 'Custom Pipe Fan Alerts'],
    badge: null,
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="how" className="relative z-10 overflow-hidden" ref={ref}>
      {/* Analysis Pipeline */}
      <div className="section-pad" style={{ paddingBottom: '100px' }}>
        <div className="mx-auto max-w-6xl px-4 lg:px-0" style={{ pointerEvents: 'auto' }}>
          <Reveal className="text-center mb-24">
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '20px' }}>
              The Analysis Pipeline
            </h2>
            <p style={{ fontSize: '13px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
              YOUR STRUCTURE TO ORBITAL INTELLIGENCE
            </p>
          </Reveal>

          {/* Pipeline Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {pipelineSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{
                    y: -14,
                    scale: 1.03,
                    borderColor: 'rgba(0,240,255,0.35)',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(0,240,255,0.2), inset 0 0 30px rgba(0,240,255,0.05)',
                    transition: { duration: 0.4 },
                  }}
                  className="glass glow-border group"
                  style={{
                    padding: '36px 32px',
                    borderRadius: '18px',
                    height: '100%',
                    cursor: 'default',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(0,240,255,0.02))',
                  }}
                >
                  {/* Animated background glow */}
                  <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(0,240,255,0.08), transparent)', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.5s', borderRadius: '18px' }} className="group-hover:opacity-100" />
                  {/* Shimmer effect */}
                  <div
                    className="group-hover:animate-[shimmer_1.5s_ease-in-out]"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.04), transparent)',
                      pointerEvents: 'none',
                      borderRadius: '18px',
                    }}
                  />
                  <motion.div
                    whileHover={{ scale: 1.25, rotate: 12 }}
                    style={{ marginBottom: '24px', color: '#00f0ff', opacity: 0.9, position: 'relative', zIndex: 1 }}
                  >
                    {step.icon}
                  </motion.div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '12px', textShadow: '0 0 20px rgba(0,240,255,0.1)', position: 'relative', zIndex: 1 }}>{step.title}</h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'rgba(255,255,255,0.5)', position: 'relative', zIndex: 1 }}>{step.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Precision Instruments */}
      <div className="section-pad" style={{ paddingTop: '60px' }}>
        <div className="mx-auto max-w-6xl" style={{ pointerEvents: 'auto' }}>
          <Reveal className="mb-12">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                  Precision Instruments
                </h2>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', maxWidth: '500px', lineHeight: 1.7 }}>
                  Our toolkit is engineered for the highest fidelity imaging and
                  pixel-perfect spatial intelligence pipelines.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <motion.button
                  whileHover={{ scale: 1.08, borderColor: 'rgba(0,240,255,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.04)',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08, borderColor: 'rgba(0,240,255,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.04)',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </Reveal>

          {/* Instrument Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {instruments.map((inst, i) => (
              <Reveal key={inst.title} delay={i * 0.12}>
                <motion.div
                  whileHover={{
                    y: -8,
                    borderColor: 'rgba(0,240,255,0.2)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.3), 0 0 30px rgba(0,240,255,0.06)',
                    transition: { duration: 0.3 },
                  }}
                  className="glass glow-border"
                  style={{
                    padding: '28px 24px',
                    borderRadius: '16px',
                    height: '100%',
                    cursor: 'default',
                  }}
                >
                  {/* Badge/icon area */}
                  <div
                    style={{
                      width: '100%',
                      height: '120px',
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {inst.badge && (
                      <motion.span
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                          fontSize: '32px',
                          fontWeight: 900,
                          color: inst.badgeColor || '#fff',
                          opacity: 0.6,
                          letterSpacing: '0.05em',
                        }}
                      >
                        {inst.badge}
                      </motion.span>
                    )}
                    {!inst.badge && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, rgba(0,240,255,0.15) 0%, transparent 70%)',
                        }}
                      />
                    )}
                  </div>

                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#00f0ff', marginBottom: '10px' }}>{inst.title}</h3>
                  <p style={{ fontSize: '12px', lineHeight: 1.7, color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>{inst.desc}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {inst.features.map((f) => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
