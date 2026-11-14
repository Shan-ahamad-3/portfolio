import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiUsers, FiCalendar, FiActivity } from 'react-icons/fi';
import Section from './ui/Section';
import { volunteering } from '../data/resume';

const volunteerPhotos = [
  { src: '/images/vol-1.jpg', alt: 'Vizag Volunteers on-ground operations' }
];

export default function Volunteering() {
  const [selectedImg, setSelectedImg] = useState(null);

  // Lock body scroll when lightbox is active
  useEffect(() => {
    if (selectedImg) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImg]);

  return (
    <Section 
      id="volunteering" 
      title="Volunteering Leadership" 
      tag="[ 05 // LEADERSHIP ]"
    >
      {/* Split Operational Dossier: 7 cols Left, 5 cols Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch font-mono">
        
        {/* Left Column (lg:col-span-7): Operational Dossier with internal 3-cell metric bar */}
        <div className="lg:col-span-7 swiss-glass rounded-2xl overflow-hidden flex flex-col justify-between">
          <div className="p-6 md:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="text-xs font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                  COMMUNITY LOGISTICS & EVENT OPERATIONS
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[var(--text-primary)] leading-tight mt-1">
                  {volunteering.org}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                {volunteering.period}
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-semibold text-[var(--accent-ice)]">
                {volunteering.role}
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
                {volunteering.description}
              </p>
            </div>
          </div>

          {/* Bottom 3-Cell Tabular Metric Bar with internal 1px hair dividers */}
          <div className="border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] bg-[var(--bg-canvas)]/30">
            <div className="p-4 sm:p-5 space-y-1">
              <div className="text-[10px] text-[var(--text-secondary)] uppercase flex items-center gap-1.5">
                <FiUsers className="w-3 h-3 text-[var(--accent-primary)]" />
                <span>TEAM SIZE</span>
              </div>
              <div className="text-2xl font-bold font-mono text-[var(--text-primary)] tabular-nums">
                20+
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] font-sans">
                Volunteers Led
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-1">
              <div className="text-[10px] text-[var(--text-secondary)] uppercase flex items-center gap-1.5">
                <FiActivity className="w-3 h-3 text-[var(--accent-primary)]" />
                <span>SCALE</span>
              </div>
              <div className="text-2xl font-bold font-mono text-[var(--text-primary)] tabular-nums">
                1,000+
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] font-sans">
                Attendees Coordinated
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-1">
              <div className="text-[10px] text-[var(--text-secondary)] uppercase flex items-center gap-1.5">
                <FiCalendar className="w-3 h-3 text-[var(--accent-primary)]" />
                <span>MAJOR EVENTS</span>
              </div>
              <div className="text-base lg:text-lg font-semibold leading-snug font-sans text-[var(--text-primary)] pt-0.5">
                Vizag Navy Marathon & Yogandhra
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (lg:col-span-5): Single Framed Photograph with Overlaid Frosted Caption Bar */}
        <div className="lg:col-span-5 swiss-glass rounded-2xl p-3 relative overflow-hidden flex flex-col justify-between">
          <div className="relative w-full h-full min-h-[300px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-black/40">
            {volunteerPhotos.map((photo, i) => (
              <div
                key={i}
                onClick={() => setSelectedImg(photo)}
                className="group relative w-full h-full cursor-pointer"
                title="Click to view full photo"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = '/images/headshot.jpg';
                  }}
                />
                
                {/* Overlaid Frosted Glass Caption Bar inside photo frame */}
                <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-lg bg-[#050707]/75 backdrop-blur-md border border-white/15 text-xs font-mono text-white flex items-center justify-between shadow-lg">
                  <span className="font-semibold tracking-wide">ON-GROUND EVENT OPERATIONS</span>
                  <span className="text-[var(--accent-primary)] font-bold">LIVE OPS</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2.5 border-t border-[var(--border-subtle)] mt-2 flex items-center justify-between text-[11px] text-[var(--text-secondary)] px-1">
            <span>Directing crowd orientation and safety</span>
            <span className="text-[var(--accent-primary)] font-bold">2024 - PRESENT</span>
          </div>
        </div>

      </div>

      {/* Full-size Image Lightbox / Modal Overlay mounted via Portal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
              className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-[var(--bg-canvas)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl cursor-default"
              >
                {/* Close Button with 44px min touch target */}
                <button
                  onClick={() => setSelectedImg(null)}
                  type="button"
                  aria-label="Close image preview"
                  className="absolute top-4 right-4 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>

                <div className="w-full max-h-[75vh] bg-black/60 flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={selectedImg.src}
                    alt={selectedImg.alt}
                    className="w-full h-full max-h-[70vh] object-contain rounded-lg"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <div>
                    <span className="font-bold text-[var(--text-primary)] font-heading text-base block">
                      Vizag Volunteers • Event Operations
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      Directing safety and logistics across community marathon cohorts
                    </span>
                  </div>
                  <span className="text-[var(--accent-primary)] font-bold">2024 - PRESENT</span>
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
