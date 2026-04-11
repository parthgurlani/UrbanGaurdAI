import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Footer({ variant = 'landing' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: (i) => ({
      opacity: 1,
      transition: { delay: i * 0.1, duration: 0.5 }
    })
  };

  if (variant === 'dashboard') {
    return (
      <footer
        style={{
          background: 'linear-gradient(135deg, rgba(0,240,255,0.02) 0%, rgba(0,20,40,0.02) 100%)',
          borderTop: '1.5px solid rgba(0,240,255,0.2)',
          padding: '32px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '28px',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{ 
            fontSize: '15px', 
            fontWeight: 700, 
            background: 'linear-gradient(135deg, #00f0ff 0%, #00d4ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '0.05em',
            marginBottom: '4px' 
          }}>
            UrbanGuard AI
          </p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.02em' }}>
            © {new Date().getFullYear()} Celestial Observer Protocol Active
          </p>
        </div>
        <div style={{ display: 'flex', gap: '36px' }}>
          {['Privacy', 'Terms', 'API Docs', 'Status'].map((link) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ scale: 1.05, color: 'rgba(255,255,255,0.9)' }}
              style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.50)',
                textDecoration: 'none',
                fontWeight: 500,
                letterSpacing: '0.05em',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer',
              }}
            >
              {link}
            </motion.a>
          ))}
        </div>
      </footer>
    );
  }

  // Landing footer — enhanced with premium styling
  return (
    <motion.footer
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
      className="relative z-10"
      style={{ 
        background: 'linear-gradient(180deg, rgba(0,240,255,0.03) 0%, rgba(0,0,0,0) 100%)',
        borderTop: '1.5px solid rgba(0,240,255,0.25)',
        backdropFilter: 'blur(12px)',
        position: 'relative',
      }}
    >
      {/* Subtle gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(circle at 50% 0%, rgba(0,240,255,0.08) 0%, transparent 60%)',
        }}
      />

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 60px',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: '40px',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr',
            padding: '32px 40px',
            gap: '32px',
          }
        }}
      >
        {/* Left: Logo and tagline */}
        <motion.div
          custom={0}
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
        >
          <p style={{ 
            fontSize: '15px', 
            fontWeight: 700,
            background: 'linear-gradient(135deg, #00f0ff 0%, #00d4ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '0.08em',
          }}>
            URBANGUARD AI
          </p>
          <p
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(0,240,255,0.5)',
            }}
          >
            Celestial Observer Protocol
          </p>
        </motion.div>

        {/* Center: Status indicator */}
        <motion.div
          custom={1}
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 18px',
            background: 'rgba(0,240,255,0.05)',
            border: '1px solid rgba(0,240,255,0.15)',
            borderRadius: '8px',
            justifySelf: 'center',
          }}
        >
          <div
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#00f0ff',
              boxShadow: '0 0 12px rgba(0,240,255,0.8)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          <p
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            System Active
          </p>
        </motion.div>

        {/* Right: Navigation links */}
        <motion.div
          custom={2}
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ display: 'flex', gap: '36px', justifyContent: 'flex-end' }}
        >
          {['Privacy', 'Terms', 'System Status'].map((link, idx) => (
            <motion.a
              key={link}
              href="#"
              whileHover={{ 
                y: -2,
                textShadow: '0 0 12px rgba(0,240,255,0.4)',
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer',
              }}
            >
              {link}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider and copyright */}
      <motion.div
        custom={3}
        variants={itemVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{
          borderTop: '1px solid rgba(0,240,255,0.1)',
          padding: '16px 60px',
          textAlign: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '0.05em',
          }}
        >
          © {new Date().getFullYear()} UrbanGuard AI. All rights reserved. | Geospatial Intelligence Platform
        </p>
      </motion.div>
    </motion.footer>
  );
}
