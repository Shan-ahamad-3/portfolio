import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink } from 'react-icons/fi';
import Section from './ui/Section';

const certList = [
  {
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    badge: "Object-Oriented Programming & File Processing",
    image: "/cert-python.jpg"
  },
  {
    title: "Python for Data Science",
    issuer: "Infosys Springboard",
    badge: "Numerical Computing & Statistical Libraries",
    image: "/cert-infosys.jpg"
  },
  {
    title: "Essentials of Generative AI",
    issuer: "Microsoft & DigiSaksham",
    badge: "Foundational Generative AI Concepts & Prompting",
    image: "/cert-microsoft.jpg"
  }
];

export default function Certifications() {
  const [lightboxCert, setLightboxCert] = useState(null);

  useEffect(() => {
    if (lightboxCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxCert]);

  return (
    <Section 
      id="certifications" 
      title="Certifications"
      contextLabel="Verified"
    >
      {/* Full-width 3-Column Archival Gallery with p-2.5 warm archival mats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {certList.map((cert) => (
          <div 
            key={cert.title} 
            className="group flex flex-col space-y-4"
          >
            {/* Deeper warm archival mat (#E6E2D6 Light / #1E2521 Dark) with compact p-2.5 */}
            <button
              type="button"
              onClick={() => setLightboxCert(cert)}
              className="w-full aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] relative cursor-pointer bg-[var(--bg-mat)] p-2.5 transition-colors duration-200 text-left focus:outline-hidden focus:ring-2 focus:ring-[var(--accent-primary)]"
              aria-label={`View ${cert.title} credential`}
              title="Click to view credential"
            >
              <div className="w-full h-full rounded-md border border-[var(--border-subtle)]/70 bg-white/40 dark:bg-black/20 overflow-hidden flex items-center justify-center">
                <img 
                  src={cert.image} 
                  alt={`${cert.title} certificate preview`} 
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-white text-xs font-sans">
                <span className="font-semibold tracking-wide">View Credential</span>
                <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
              </div>
            </button>

            {/* Aligned metadata and 2-line subtitle heights */}
            <div className="flex-1 flex flex-col space-y-1.5">
              <span className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                {cert.issuer}
              </span>
              <h3 className="font-display text-lg sm:text-[19px] font-semibold leading-snug text-[var(--text-primary)]">
                {cert.title}
              </h3>
              <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] text-[var(--text-secondary)] min-h-[3.25rem]">
                {cert.badge}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Centered Portal Lightbox Modal mounted directly to document.body */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {lightboxCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              onClick={() => setLightboxCert(null)}
              className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ scale: 0.95, opacity: 0, transition: { duration: 0.1 } }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-[var(--bg-canvas)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl cursor-default"
              >
                <button
                  onClick={() => setLightboxCert(null)}
                  type="button"
                  aria-label="Close certificate preview"
                  className="absolute top-4 right-4 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>

                <div className="w-full max-h-[75vh] bg-[var(--bg-mat)] flex items-center justify-center p-4 sm:p-6">
                  <img
                    src={lightboxCert.image}
                    alt={lightboxCert.title}
                    className="w-full h-full max-h-[70vh] object-contain rounded-lg"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-sans">
                  <div>
                    <span className="font-semibold text-[var(--text-primary)] font-display text-base block">
                      {lightboxCert.title}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      Issued by {lightboxCert.issuer}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-medium">
                    Verified Credential
                  </span>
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
