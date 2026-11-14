import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink } from 'react-icons/fi';
import Section from './ui/Section';

const certList = [
  {
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    image: "/cert-python.jpg"
  },
  {
    title: "Python for Data Science",
    issuer: "Infosys Springboard",
    image: "/cert-infosys.jpg"
  },
  {
    title: "Essentials of Generative AI",
    issuer: "Microsoft & DigiSaksham",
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
      title="Certifications" 
      tag="[ 04 // CREDENTIALS ]"
    >
      {/* 3-column Beveled Glass Certificate Plates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
        {certList.map((cert, idx) => (
          <div 
            key={idx} 
            className="swiss-glass rounded-2xl p-4 flex flex-col justify-between group hover:border-[var(--border-strong)] transition-all duration-300"
          >
            {/* Top image preview framed in rounded-lg overflow-hidden */}
            <div 
              onClick={() => setLightboxCert(cert)}
              className="h-48 w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] relative cursor-pointer bg-black/40"
              title="Click to view full certificate"
            >
              <img 
                src={cert.image} 
                alt={`${cert.title} certificate`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white text-xs font-mono backdrop-blur-[2px]">
                <span>VIEW SPECIMEN</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Bottom Glass Body */}
            <div className="p-4 space-y-2.5">
              <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase bg-[var(--accent-muted)] text-[var(--accent-primary)] border border-[var(--accent-border)]">
                {cert.issuer}
              </span>
              <h3 className="text-base sm:text-lg font-bold font-heading text-[var(--text-primary)] leading-snug">
                {cert.title}
              </h3>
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

                <div className="w-full max-h-[75vh] bg-black/60 flex items-center justify-center p-2 sm:p-4">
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
                  <span className="px-3 py-1 rounded-md bg-[var(--accent-muted)] text-[var(--accent-primary)] border border-[var(--accent-border)] font-bold">
                    VERIFIED CREDENTIAL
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
