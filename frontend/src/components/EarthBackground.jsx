import { useEffect, useRef } from 'react';

export default function EarthBackground() {
  const iframeRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!iframeRef.current) return;
      const dx = (e.clientX / window.innerWidth - 0.5) * 15;
      const dy = (e.clientY / window.innerHeight - 0.5) * 15;
      iframeRef.current.style.transform = `translate(${dx}px, ${dy}px) scale(1.2)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0">
      {/* NASA 3D Earth — sits at z-0, receives pointer events for auto-rotate */}
      <iframe
        ref={iframeRef}
        title="NASA 3D Earth Model"
        src="https://solarsystem.nasa.gov/gltf_embed/2393/"
        className="absolute inset-0 h-full w-full border-none transition-transform duration-[1200ms] ease-out"
        style={{ transform: 'scale(1.2)', opacity: 0.65 }}
        allow="autoplay; fullscreen; xr-spatial-tracking"
        loading="eager"
      />

      {/* Gradient overlays — pointer-events-none so they don't block the iframe */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.7)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/25 via-transparent to-black/25" />
    </div>
  );
}
