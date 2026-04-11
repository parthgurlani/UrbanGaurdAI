import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Map View', to: '/dashboard' },
    { label: 'Change Detection', to: '/dashboard' },
    { label: 'Reports', to: '#' },
    { label: 'Compliance Rules', to: '#' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        borderBottom: scrolled 
          ? '1.5px solid rgba(0,240,255,0.2)' 
          : '1.5px solid rgba(0,240,255,0.08)',
        background: scrolled 
          ? 'linear-gradient(180deg, rgba(10,10,15,0.97) 0%, rgba(10,10,15,0.92) 100%)'
          : 'linear-gradient(180deg, rgba(10,10,15,0.6) 0%, rgba(10,10,15,0.4) 100%)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        boxShadow: scrolled 
          ? '0 12px 40px rgba(0,240,255,0.06), inset 0 1px 0 rgba(0,240,255,0.1)' 
          : 'inset 0 1px 0 rgba(0,240,255,0.05)',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 40px',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <motion.span
            whileHover={{ scale: 1.05, textShadow: '0 0 20px rgba(0,240,255,0.4)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              fontSize: '17px',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #00f0ff 0%, #00d4ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.01em',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            UrbanGuard AI
          </motion.span>
        </Link>

        {/* Desktop Nav Links — properly centered with enhanced styling */}
        <div className="hidden lg:flex" style={{ alignItems: 'center', gap: '36px', flex: 1, justifyContent: 'center', marginLeft: '40px', marginRight: '40px' }}>
          {navLinks.map((link, idx) => {
            const isActive = link.to === location.pathname;
            return (
              <motion.div
                key={link.label}
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <Link
                  to={link.to}
                  style={{
                    fontSize: '13px',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#00f0ff' : 'rgba(255,255,255,0.60)',
                    textDecoration: 'none',
                    textUnderlineOffset: '8px',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    whiteSpace: 'nowrap',
                    position: 'relative',
                    paddingBottom: '4px',
                    borderBottom: isActive ? '2px solid #00f0ff' : '2px solid transparent',
                  }}
                  onMouseEnter={(e) => { 
                    if (!isActive) {
                      e.target.style.color = 'rgba(255,255,255,0.9)';
                      e.target.style.textShadow = '0 0 10px rgba(0,240,255,0.3)';
                    }
                  }}
                  onMouseLeave={(e) => { 
                    if (!isActive) {
                      e.target.style.color = 'rgba(255,255,255,0.60)';
                      e.target.style.textShadow = 'none';
                    }
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexShrink: 0 }}>
          {/* Bell */}
          <motion.button
            whileHover={{ scale: 1.12, y: -2 }}
            whileTap={{ scale: 0.92 }}
            className="hidden sm:flex"
            style={{
              background: 'rgba(0,240,255,0.05)',
              border: '1px solid rgba(0,240,255,0.15)',
              color: 'rgba(255,255,255,0.50)',
              cursor: 'pointer',
              padding: '8px 10px',
              borderRadius: '8px',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </motion.button>

          {/* Sign In */}
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ 
                scale: 1.06,
                boxShadow: '0 8px 24px rgba(0,240,255,0.3)',
                background: 'rgba(0,240,255,0.12)',
              }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block"
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                border: '1.5px solid rgba(0,240,255,0.40)',
                background: 'rgba(0,240,255,0.08)',
                color: '#00f0ff',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              Sign In
            </motion.button>
          </Link>

          {/* Avatar */}
          <motion.div
            whileHover={{ 
              scale: 1.12,
              boxShadow: '0 8px 24px rgba(0,240,255,0.4)',
            }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00f0ff 0%, #00d4ff 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
              fontWeight: 700,
              color: '#000',
              cursor: 'pointer',
              border: '2px solid rgba(0,240,255,0.35)',
              flexShrink: 0,
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            U
          </motion.div>

          {/* Mobile button */}
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.95 }}
            className="lg:hidden"
            style={{
              padding: '8px',
              borderRadius: '8px',
              background: 'rgba(0,240,255,0.05)',
              border: '1px solid rgba(0,240,255,0.15)',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            aria-label="Menu"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5">
              {mobileOpen ? (
                <>
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              borderTop: '1.5px solid rgba(0,240,255,0.15)',
              background: 'linear-gradient(180deg, rgba(10,10,15,0.97) 0%, rgba(10,10,15,0.92) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow: 'inset 0 4px 12px rgba(0,240,255,0.05)',
            }}
            className="lg:hidden"
          >
            <div style={{ padding: '12px 32px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'block',
                      padding: '12px 16px',
                      color: 'rgba(255,255,255,0.65)',
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: 500,
                      borderRadius: '8px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(0,240,255,0.08)';
                      e.target.style.color = 'rgba(255,255,255,0.9)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = 'rgba(255,255,255,0.65)';
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
