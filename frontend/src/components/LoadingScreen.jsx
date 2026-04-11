import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: '#0a0a0f' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Orbiting ring */}
      <div className="relative mb-8 flex items-center justify-center">
        <div
          className="loading-ring"
          style={{
            width: '96px',
            height: '96px',
            borderRadius: '50%',
            border: '1px solid rgba(0,240,255,0.1)',
            borderTopColor: 'rgba(0,240,255,0.6)',
          }}
        />
        <div
          className="loading-ring"
          style={{
            position: 'absolute',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: '1px solid rgba(0,240,255,0.05)',
            borderBottomColor: 'rgba(0,240,255,0.3)',
            animationDuration: '3s',
            animationDirection: 'reverse',
          }}
        />
        {/* Center dot */}
        <div
          style={{
            position: 'absolute',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#00f0ff',
            boxShadow: '0 0 12px rgba(0,240,255,0.5)',
          }}
        />
      </div>

      <motion.p
        style={{
          fontSize: '10px',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Initializing Earth Systems
      </motion.p>
    </motion.div>
  );
}
