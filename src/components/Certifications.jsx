import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink } from 'react-icons/fi';
import Section from './ui/Section';
import Card from './ui/Card';

const certList = [
  {
    num: "01",
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    badge: "Object-Oriented Programming & File Processing",
    image: "/cert-python.jpg"
  },
  {
    num: "02",
    title: "Python for Data Science",
    issuer: "Infosys Springboard",
    badge: "Numerical Computing & Statistical Libraries",
    image: "/cert-infosys.jpg"
  },
  {
    num: "03",
    title: "Essentials of Generative AI",
    issuer: "Microsoft & DigiSaksham",
    badge: "Foundational Generative AI Concepts & Prompting",
    image: "/cert-microsoft.jpg"
  }
];

export default function Certifications() {
  const [lightboxCert, setLightboxCert] = useState(null);

  // Lock body scroll when modal is open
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
      title="Verified Credentials" 
      index="04"
    >
      {/* 3-Card Certificate Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certList.map((cert, idx) => (
          <Card 
            key={idx} 
            className="group rounded-2xl p-4 flex flex-col justify-between hover:border-[var(--accent-secondary)] transition-all duration-300"
          >
            {/* Top image preview with nested radius (rounded-lg) */}
            <div 
              onClick={() => setLightboxCert(cert)}
              className="h-48 w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] relative cursor-pointer bg-[var(--bg-canvas)]"
              title="Click to view full certificate"
            >
              <img 
                src={cert.image} 
                alt={`${cert.title} certificate preview`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white text-xs font-mono backdrop-blur-[2px]">
                <span className="font-semibold tracking-wide">Inspect Credential</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Bottom editorial content */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)] border border-[var(--accent-secondary)]/30 font-mono">
                  {cert.issuer}
                </span>
                <span className="text-xs font-mono text-[var(--text-secondary)]">
                  {cert.num}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-[var(--text-primary)] leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] font-sans mt-1">
                  {cert.badge}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Centered Portal Lightbox Modal mounted directly to document.body */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {lightboxCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxCert(null)}
              className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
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
                  onClick={() => setLightboxCert(null)}
                  type="button"
                  aria-label="Close certificate preview"
                  className="absolute top-4 right-4 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>

                <div className="w-full max-h-[75vh] bg-black/50 flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={lightboxCert.image}
                    alt={lightboxCert.title}
                    className="w-full h-full max-h-[70vh] object-contain rounded-lg"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <div>
                    <span className="font-bold text-[var(--text-primary)] font-heading text-base block">
                      {lightboxCert.title}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      Issued by {lightboxCert.issuer}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)] font-bold">
                    Official Verification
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
