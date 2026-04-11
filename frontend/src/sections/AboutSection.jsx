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

function AnimatedCounter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      {prefix}{value}{suffix}
    </motion.span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 section-pad overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 lg:px-0" style={{ pointerEvents: 'auto' }}>
        {/* Section Header */}
        <Reveal className="mb-24">
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '24px' }}>
            Beyond Visibility
          </h2>
          <p style={{ fontSize: '16px', lineHeight: 2, color: 'rgba(255,255,255,0.5)', maxWidth: '700px', fontWeight: 400 }}>
            UrbanWatch AI transforms raw geospatial data into actionable intelligence. By leveraging
            multi-sensor satellite streams, we provide clarity in a world of constant motion. Our
            mission is to provide the "Celestial Perspective" — a viewpoint that transcends
            atmospheric limitations.
          </p>
        </Reveal>

        {/* Stats Row */}
        <Reveal delay={0.2}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            {/* Stat 1 */}
            <motion.div
              whileHover={{ y: -12, scale: 1.03 }}
              className="glass glow-border"
              style={{ 
                padding: '40px 36px', 
                borderRadius: '18px', 
                cursor: 'default',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,240,255,0.03))',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0,240,255,0.08), transparent)', borderRadius: '50%', transform: 'translate(80px, -80px)' }} />
              <motion.p
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{ fontSize: '56px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '12px', textShadow: '0 0 30px rgba(0,240,255,0.2)', position: 'relative' }}
              >
                <AnimatedCounter value="1.2" suffix="m" />
              </motion.p>
              <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(0,240,255,0.6)', position: 'relative' }}>
                SAT IMAGES DAILY
              </p>
            </motion.div>

            {/* Stat 2 */}
            <motion.div
              whileHover={{ y: -12, scale: 1.03 }}
              className="glass glow-border"
              style={{ 
                padding: '40px 36px', 
                borderRadius: '18px', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                cursor: 'default',
                background: 'linear-gradient(135deg, rgba(0,240,255,0.03), rgba(0,200,220,0.02))',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 100% 0%, rgba(0,240,255,0.06), transparent)', pointerEvents: 'none' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', position: 'relative' }}>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <svg width='20' height='20' viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </motion.div>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#fff', textShadow: '0 0 15px rgba(0,240,255,0.1)' }}>99.9% Accuracy</span>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, position: 'relative' }}>
                Validated in quarterly verification audits globally
              </p>
            </motion.div>

            {/* Stat 3 */}
            <motion.div
              whileHover={{ y: -12, scale: 1.03 }}
              className="glass glow-border"
              style={{ 
                padding: '40px 36px', 
                borderRadius: '18px', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                cursor: 'default',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(0,240,255,0.02))',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', bottom: 0, left: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0,240,255,0.06), transparent)', borderRadius: '50%', transform: 'translate(-80px, 80px)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', position: 'relative' }}>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </motion.div>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#fff', textShadow: '0 0 15px rgba(0,240,255,0.1)' }}>4s Latency</span>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, position: 'relative' }}>
                Real-time alerts within your strategic command pipeline
              </p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
