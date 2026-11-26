import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../data/resume';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }
  }
});

export default function Hero() {
  return (
    <section className="py-12 lg:py-16 relative">
      <div className="max-w-5xl mx-auto px-6">
        {/* Balanced 8/4 Editorial Split fitting cleanly within 1440x810 desktop viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column (8 cols): Staggered Editorial Feature Typography & CTAs */}
          <div className="lg:col-span-8 space-y-5 text-left">
            <motion.div {...fadeUp(0)} className="space-y-2.5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] uppercase">
                MOHAMMAD ZEESHAN AHAMAD
              </h1>
              <p className="font-display text-lg sm:text-xl font-semibold text-[var(--text-secondary)] tracking-tight">
                {profile.title}
              </p>
            </motion.div>

            <motion.p
              {...fadeUp(0.08)}
              className="font-sans text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch] text-[var(--text-secondary)] font-normal"
            >
              Computer Science graduate focused on Python data processing, statistical cleaning, and web development. Hands-on experience cleaning 100K+ row datasets with Pandas and building responsive web interfaces.
            </motion.p>

            {/* 3-Action Bar: 44px min touch targets + subtle hover lift */}
            <motion.div {...fadeUp(0.16)} className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] text-sm font-semibold transition-colors duration-200 group"
              >
                <FiLinkedin className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors" />
                <span>LinkedIn</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] text-sm font-semibold transition-colors duration-200 group"
              >
                <FiGithub className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-6 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] text-sm font-semibold transition-colors duration-200"
              >
                <FiMail className="w-4 h-4 shrink-0" />
                <span>Get in Touch</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column (4 cols): Editorial Portrait Card with sleek VISAKHAPATNAM, INDIA caption bar */}
          <motion.div {...fadeUp(0.16)} className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[285px] rounded-2xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={profile.photo}
                  alt="Mohammad Zeeshan Ahamad"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="px-4 py-2.5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-between text-[11.5px] font-sans font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                <span>VISAKHAPATNAM, INDIA</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
