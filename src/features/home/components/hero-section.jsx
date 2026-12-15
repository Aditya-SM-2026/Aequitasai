import { motion } from 'framer-motion';
import ContactModalLink from '@components/ui/contact-modal-link';

const EASE = [0.16, 1, 0.3, 1];

const HeroSection = () => {
  return (
    <section id="home-hero" className="space-command-hero hero-video-background relative flex min-h-[calc(100svh-4rem)] overflow-hidden">
      <video
        className="hero-background-video"
        src="/images/bgVideo.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="hero-background-overlay" aria-hidden="true" />

      <div className="hero-overlay-content relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-center px-5 sm:px-6 lg:px-8">
        <p className="mission-eyebrow font-mono text-xs uppercase tracking-[0.38em] animate-[fadeUp_0.7s_both]">
          We build
        </p>

        <div className="hero-beam-target relative mt-6 w-full animate-[fadeUp_0.7s_both] [animation-delay:80ms]">
          <h1 className="mission-headline font-black leading-[0.98]" aria-label="AI systems that run your work.">
            <span aria-hidden="true">AI systems that run</span>
            <span aria-hidden="true" className="mission-headline-accent">your work.</span>
          </h1>
        </div>

        <p className="mission-subcopy mt-6 max-w-xl text-lg leading-relaxed sm:text-xl lg:text-2xl animate-[fadeUp_0.7s_both] [animation-delay:160ms]">
          Agentic systems built around your workflow, data, and approvals.
        </p>

        <div className="hero-actions mt-8 flex flex-wrap items-center gap-4 animate-[fadeUp_0.7s_both] [animation-delay:240ms]">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2, ease: EASE }}>
            <ContactModalLink
              className="mission-primary-action inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium transition-colors duration-200"
            >
              Contact us
            </ContactModalLink>
          </motion.div>
          <motion.a
            href="#products"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="mission-secondary-action inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium"
          >
            See what we&apos;ve built
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
