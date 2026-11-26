import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import Section from './ui/Section';
import { volunteering } from '../data/resume';

const volunteerPhoto = {
  src: '/images/vol-1.jpg',
  alt: 'Vizag Volunteers team coordination at a public event'
};

export default function Volunteering() {
  const [selectedImg, setSelectedImg] = useState(null);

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
      title="Volunteering"
      contextLabel="Vizag Volunteers"
    >
      {/* Vertically Balanced 5/7 Split directly on canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        
        {/* Left Column (5 cols): Single Verified Photo + single-line caption */}
        <div className="lg:col-span-5 space-y-2.5">
          <button
            type="button"
            onClick={() => setSelectedImg(volunteerPhoto)}
            className="group relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] cursor-pointer bg-[var(--bg-elevated)] block text-left transition-colors focus:outline-hidden focus:ring-2 focus:ring-[var(--accent-primary)]"
            aria-label="View full volunteering photo"
            title="Click to view full photo"
          >
            <img
              src={volunteerPhoto.src}
              alt={volunteerPhoto.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              onError={(e) => {
                e.currentTarget.src = '/images/headshot.jpg';
              }}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-xs font-sans text-white">
              <span>Preview Field Photo</span>
            </div>
          </button>

          <div className="flex items-center justify-between font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)] whitespace-nowrap">
            <span>Vizag Volunteers • Visakhapatnam</span>
          </div>
        </div>

        {/* Right Column (7 cols): Narrative + Balanced 3-Column Metrics */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
                  {volunteering.org}
                </h3>
                <p className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)] mt-1">
                  {volunteering.role}
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]">
                {volunteering.period}
              </span>
            </div>

            <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch] text-[var(--text-secondary)]">
              {volunteering.description}
            </p>
          </div>

          {/* Aligned 3-Column Impact Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[var(--border-subtle)] items-start">
            <div className="space-y-1">
              <div className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Volunteers Led
              </div>
              <div className="text-2xl font-medium font-mono text-[var(--text-primary)] leading-tight">
                20+
              </div>
            </div>

            <div className="space-y-1 sm:border-l sm:border-[var(--border-subtle)] sm:pl-6">
              <div className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Attendees Coordinated
              </div>
              <div className="text-2xl font-medium font-mono text-[var(--text-primary)] leading-tight">
                1,000+
              </div>
            </div>

            <div className="space-y-1 sm:border-l sm:border-[var(--border-subtle)] sm:pl-6">
              <div className="font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Events
              </div>
              <div className="font-sans text-[15px] font-medium leading-snug text-[var(--text-primary)]">
                Vizag Navy Marathon & Yogasandhya
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Full-size Image Lightbox / Modal Overlay mounted via Portal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              onClick={() => setSelectedImg(null)}
              className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ scale: 0.95, opacity: 0, transition: { duration: 0.1 } }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-[var(--bg-canvas)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl cursor-default"
              >
                <button
                  onClick={() => setSelectedImg(null)}
                  type="button"
                  aria-label="Close image preview"
                  className="absolute top-4 right-4 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>

                <div className="w-full max-h-[75vh] bg-[var(--bg-mat)] flex items-center justify-center p-3 sm:p-5">
                  <img
                    src={selectedImg.src}
                    alt={selectedImg.alt}
                    className="w-full h-full max-h-[70vh] object-contain rounded-lg"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-[var(--text-secondary)]">
                  <div>
                    <span className="font-semibold text-[var(--text-primary)] font-display text-base block">
                      Vizag Volunteers • Community Events
                    </span>
                    <span>Volunteer coordination and attendee guidance</span>
                  </div>
                  <span className="font-mono font-medium text-[var(--text-primary)]">2024 - Present</span>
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
