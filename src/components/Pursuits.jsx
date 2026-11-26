import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import Section from './ui/Section';

const clockNodes = [
  {
    id: '12',
    title: 'Chess',
    nodeLabel: 'Chess',
    angle: 0,
    subtitle: 'District-Level Player',
    image: '/images/pursuits/chess.jpg',
    copy: "I love playing chess—whether it's a slow, thoughtful game over the board or a quick online match between tasks. I've played in district-level tournaments too, and I'm always open for a good game if you play."
  },
  {
    id: '03',
    title: 'Karate',
    nodeLabel: 'Karate',
    angle: 90,
    subtitle: 'National-Level Brown Belt',
    image: '/images/pursuits/karate.jpg',
    copy: "I've trained in karate up to a national-level brown belt, which helps me stay active and maintain my composure."
  },
  {
    id: '06',
    title: 'Badminton',
    nodeLabel: 'Badminton',
    angle: 180,
    subtitle: 'Singles & Doubles',
    image: '/images/pursuits/badminton.jpg',
    copy: "Nothing beats a good game of badminton with friends after hours in front of a screen. Always up for a lively singles or doubles rally."
  },
  {
    id: '09',
    title: 'Reading & Poetry',
    nodeLabel: 'Reading & Poetry',
    angle: 270,
    subtitle: 'Books & Verse',
    image: '/images/pursuits/literature.jpg',
    copy: "When things slow down, I enjoy reading good non-fiction and poetry—especially Mary Oliver and Rupi Kaur—and occasionally writing quiet verses of my own in English and Hindi."
  }
];

const nodePositions = {
  '12': '-top-5 left-1/2 -translate-x-1/2 min-w-[78px]',
  '03': '-right-10 sm:-right-12 top-1/2 -translate-y-1/2 min-w-[82px]',
  '06': '-bottom-5 left-1/2 -translate-x-1/2 min-w-[96px]',
  '09': '-left-14 sm:-left-16 top-1/2 -translate-y-1/2'
};

export default function Pursuits() {
  const [activeId, setActiveId] = useState('06'); // Badminton default (180° down)
  const [rotationAngle, setRotationAngle] = useState(180); // Points straight down to Badminton
  const [lightboxImg, setLightboxImg] = useState(null);

  const activeNode = clockNodes.find((n) => n.id === activeId) || clockNodes[2];

  useEffect(() => {
    if (lightboxImg) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxImg]);

  const handleSelectNode = (nodeId) => {
    const targetNode = clockNodes.find((n) => n.id === nodeId);
    if (!targetNode) return;

    setActiveId(nodeId);

    // Cumulative 360-degree clockwise rotation (onClick only)
    const currentNorm = ((rotationAngle % 360) + 360) % 360;
    const delta = (targetNode.angle - currentNorm + 360) % 360;
    if (delta > 0) {
      setRotationAngle((prev) => prev + delta);
    }
  };

  return (
    <Section 
      id="interests" 
      title="Interests"
      contextLabel="Off-Screen"
    >
      {/* Balanced 5/7 Split directly on canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        
        {/* Left Column (5 cols): Interactive Radial Dial with spring rotation & active pulse ring */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-8 px-14 sm:px-16 overflow-visible">
          <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center font-sans select-none overflow-visible">
            
            {/* Concentric Precision Rings */}
            <div className="absolute inset-0 rounded-full border border-[var(--border-strong)]" />
            <div className="absolute inset-6 rounded-full border border-dashed border-[var(--border-subtle)]" />
            <div className="absolute inset-14 rounded-full border border-[var(--border-subtle)]" />
            
            {/* Crosshair Hairlines */}
            <div className="absolute w-full h-[1px] bg-[var(--border-subtle)] pointer-events-none" />
            <div className="absolute h-full w-[1px] bg-[var(--border-subtle)] pointer-events-none" />

            {/* Spring-driven Rotating Radial Pointer Beam */}
            <motion.div
              animate={{ rotate: rotationAngle }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="relative w-[3px] h-1/2 bg-[var(--accent-primary)] origin-bottom -translate-y-1/2 rounded-full">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)]" />
              </div>
            </motion.div>

            {/* Central Hub */}
            <div className="relative z-10 w-24 h-24 rounded-full bg-[var(--bg-canvas)] border-2 border-[var(--border-strong)] flex flex-col items-center justify-center px-2 text-center">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] mb-1" />
              <span className="text-[11px] text-[var(--text-primary)] font-sans font-semibold leading-tight">
                {activeNode.title}
              </span>
            </div>

            {/* 4 Cardinal Nodes with hover/tap scale & active pulse ring */}
            {clockNodes.map((node) => {
              const isActive = activeId === node.id;
              return (
                <motion.button
                  key={node.id}
                  onClick={() => handleSelectNode(node.id)}
                  type="button"
                  aria-label={`Select ${node.title}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`absolute ${nodePositions[node.id]} min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer z-20 ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] font-bold'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0, 0.55] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-xl border-2 border-[var(--accent-primary)] pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{node.nodeLabel}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Column (7 cols): Editorial Hobby Frame with AnimatePresence crossfade */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
                <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
                  {activeNode.title}
                </h3>
                <p className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  {activeNode.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <button
                  type="button"
                  onClick={() => setLightboxImg(activeNode)}
                  className="sm:col-span-5 relative group aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] bg-[var(--bg-elevated)] cursor-pointer block w-full text-left transition-colors focus:outline-hidden focus:ring-2 focus:ring-[var(--accent-primary)]"
                  aria-label={`View full ${activeNode.title} photo`}
                  title="Click to view full photo"
                >
                  <img
                    src={activeNode.image}
                    alt={activeNode.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-xs font-sans text-white">
                    <span>View Image</span>
                  </div>
                </button>

                <div className="sm:col-span-7">
                  <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch] text-[var(--text-primary)]">
                    {activeNode.copy}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal Overlay mounted via Portal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {lightboxImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              onClick={() => setLightboxImg(null)}
              className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ scale: 0.95, opacity: 0, transition: { duration: 0.1 } }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full bg-[var(--bg-canvas)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl cursor-default"
              >
                <button
                  onClick={() => setLightboxImg(null)}
                  type="button"
                  aria-label="Close image preview"
                  className="absolute top-4 right-4 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>

                <div className="w-full max-h-[75vh] bg-[var(--bg-mat)] flex items-center justify-center p-3 sm:p-5">
                  <img
                    src={lightboxImg.image}
                    alt={lightboxImg.title}
                    className="w-full h-full max-h-[70vh] object-contain rounded-lg"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-sans text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)] font-display text-sm">
                    {lightboxImg.title} — {lightboxImg.subtitle}
                  </span>
                  <span className="font-medium text-[var(--text-primary)]">{lightboxImg.title}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </Section>
  );
}
