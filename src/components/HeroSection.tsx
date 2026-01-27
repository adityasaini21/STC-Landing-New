import { ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import logo from '@/assets/stc-logo.png';

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-navy-dark to-primary" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, hsl(160 84% 35% / 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, hsl(210 100% 50% / 0.2) 0%, transparent 50%),
                           radial-gradient(circle at 40% 40%, hsl(45 80% 55% / 0.1) 0%, transparent 30%)`,
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-secondary/20 rounded-full animate-float opacity-30" />
      <div className="absolute bottom-1/3 right-16 w-32 h-32 border border-gold/20 rounded-full animate-float opacity-20" style={{ animationDelay: '2s' }} />

      <motion.div
        className="relative container mx-auto px-4 py-20 lg:py-32"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Logo */}
          <motion.div className="mb-8" variants={fadeInUp}>
            <img
              src={logo}
              alt="STC Wealth Care"
              className="h-32 md:h-44 lg:h-52 w-auto object-contain drop-shadow-2xl"
            />
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6"
            variants={fadeInUp}
          >
            Your Trusted Partner in{' '}
            <span className="text-gradient-gold inline-block">Wealth</span>,{' '}
            <span className="text-secondary">Property</span> &{' '}
            <span className="text-sky">Financial Security</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-primary-foreground/80 mb-4"
            variants={fadeInUp}
          >
            Real Estate • Insurance • Loan Services
          </motion.p>

          <motion.p
            className="text-base md:text-lg text-primary-foreground/70 max-w-2xl mb-10"
            variants={fadeInUp}
          >
            Expert financial guidance to help you build, protect, and grow your wealth with confidence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeInUp}>
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg shadow-glow animate-pulse-glow"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Shield className="mr-2 h-5 w-5" />
              Get Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6 text-lg"
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-16 flex flex-wrap justify-center gap-8 text-primary-foreground/60 text-sm"
            variants={fadeInUp}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Trusted by 1000+ Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>100% Secure</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};
