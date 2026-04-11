import { motion } from 'framer-motion';
import AuthPanel from '../sections/AuthPanel';
import Footer from '../sections/Footer';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
});

export default function LoginPage() {
  return (
    <>
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ paddingTop: '100px', paddingBottom: '60px', width: '100%', maxWidth: '100vw' }}
      >
        <div className="relative z-10 w-full" style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
            {/* Left Side — Branding (centered vertically & text centered on mobile, left on desktop) */}
            <motion.div
              className="flex-1 max-w-2xl text-center lg:text-left"
              {...fadeUp(0.2)}
            >
              {/* Protocol label */}
              <motion.p
                {...fadeUp(0.3)}
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: '#00f0ff',
                  marginBottom: '24px',
                }}
              >
                Celestial Observer Protocol
              </motion.p>

              {/* Title */}
              <motion.h1 {...fadeUp(0.4)} className="text-glow" style={{ marginBottom: '28px' }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: 'clamp(42px, 7vw, 80px)',
                    fontWeight: 800,
                    lineHeight: 1.08,
                    color: '#fff',
                    letterSpacing: '-0.03em',
                  }}
                >
                  UrbanGuard{' '}
                  <span className="text-gradient-cyan" style={{ fontStyle: 'italic', fontWeight: 900 }}>
                    AI
                  </span>
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                {...fadeUp(0.5)}
                style={{
                  fontSize: '16px',
                  lineHeight: 1.9,
                  color: 'rgba(255,255,255,0.55)',
                  maxWidth: '480px',
                  marginBottom: '56px',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  fontWeight: 400,
                }}
                className="lg:ml-0!"
              >
                Access high-altitude tactical intelligence. Monitor urban evolution with surgical
                precision through our multi-dimensional geospatial data streams.
              </motion.p>

              {/* Stat Cards */}
              <motion.div
                {...fadeUp(0.7)}
                style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', justifyContent: 'center' }}
                className="lg:justify-start!"
              >
                {/* 99.9% Detection Rate */}
                <motion.div
                  whileHover={{ y: -6, borderColor: 'rgba(0,240,255,0.25)' }}
                  className="glass glow-border"
                  style={{ padding: '28px 32px', borderRadius: '16px', minWidth: '190px', textAlign: 'left' }}
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    style={{ marginBottom: '12px', display: 'inline-block' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </motion.div>
                  <p style={{ fontSize: '32px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>99.9%</p>
                  <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginTop: '6px' }}>
                    Detection Rate
                  </p>
                </motion.div>

                {/* Real-Time */}
                <motion.div
                  whileHover={{ y: -6, borderColor: 'rgba(0,240,255,0.25)' }}
                  className="glass glow-border"
                  style={{ padding: '28px 32px', borderRadius: '16px', minWidth: '190px', textAlign: 'left' }}
                >
                  <motion.div
                    animate={{ rotate: [0, -360] }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    style={{ marginBottom: '12px', display: 'inline-block' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </motion.div>
                  <p style={{ fontSize: '32px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>Real-Time</p>
                  <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginTop: '6px' }}>
                    Temporal Sync
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Side — Auth Panel */}
            <motion.div
              initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-auto lg:min-w-105 lg:max-w-115"
            >
              <AuthPanel />
            </motion.div>
          </div>
        </div>

        {/* Large decorative ring */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'min(900px, 90vw)',
            height: 'min(900px, 90vw)',
            borderRadius: '50%',
            border: '1px solid rgba(0,240,255,0.06)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      </section>
      <Footer variant="landing" />
    </>
  );
}
