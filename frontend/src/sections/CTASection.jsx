import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="relative z-10 section-pad overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 lg:px-0" style={{ pointerEvents: 'auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'linear-gradient(135deg, rgba(0,240,255,0.18) 0%, rgba(0,200,220,0.10) 50%, rgba(0,240,255,0.14) 100%)',
            border: '1.5px solid rgba(0,240,255,0.25)',
            borderRadius: '28px',
            padding: 'clamp(56px, 10vw, 100px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.08), 0 20px 80px rgba(0,240,255,0.1)',
          }}
        >
          {/* Animated background particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -30, 0],
                x: [0, 15, -15, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4 + i,
                delay: i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: 'rgba(0,240,255,0.3)',
                top: `${20 + Math.random() * 60}%`,
                left: `${10 + Math.random() * 80}%`,
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Background glow */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '-30%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,240,255,0.1) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.45)',
              marginBottom: '20px',
              position: 'relative',
            }}
          >
            Ready to achieve
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{
              fontSize: 'clamp(36px, 6vw, 62px)',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '12px',
              position: 'relative',
            }}
          >
            Orbital
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            style={{
              fontSize: 'clamp(36px, 6vw, 62px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '32px',
              position: 'relative',
            }}
            className="text-gradient-cyan"
          >
            Logic?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              fontSize: '15px',
              lineHeight: 1.9,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: '500px',
              margin: '0 auto 44px',
              position: 'relative',
            }}
          >
            Connect with our data scientists to schedule a personalized
            spatial insight of the platform, or get a technical analysis of your
            region.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              position: 'relative',
            }}
          >
            <motion.button
              whileHover={{ scale: 1.04, borderColor: 'rgba(0,240,255,0.4)' }}
              whileTap={{ scale: 0.96 }}
              className="btn-outline"
              style={{ minWidth: '160px' }}
            >
              Request Demo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(0,240,255,0.3)' }}
              whileTap={{ scale: 0.96 }}
              className="btn-cyan"
              style={{ minWidth: '160px' }}
            >
              Contact Sales
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
