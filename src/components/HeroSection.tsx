import { ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import heroBg from '@/assets/OnlyBack.png'; // <-- Image 2

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image */}
{/* Background Image */}
<div
  className="absolute inset-0 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}
/>

{/* Reduce blue color here (opacity control) */}
<div className="absolute inset-0 bg-primary/40" />

{/* Soft depth gradient (optional but recommended) */}
<div className="absolute inset-0 bg-gradient-to-b from-navy-dark/40 via-transparent to-navy-dark/50" />


      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-primary/80" />

      {/* Pattern overlay (unchanged) */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, hsl(160 84% 35% / 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, hsl(210 100% 50% / 0.2) 0%, transparent 50%),
                           radial-gradient(circle at 40% 40%, hsl(45 80% 55% / 0.1) 0%, transparent 30%)`,
        }}
      />

      {/* Decorative elements (unchanged) */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-secondary/20 rounded-full animate-float opacity-30" />
      <div
        className="absolute bottom-1/3 right-16 w-32 h-32 border border-gold/20 rounded-full animate-float opacity-20"
        style={{ animationDelay: '2s' }}
      />

      <motion.div
        className="relative container mx-auto px-4 py-20 lg:py-32 z-10"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

          {/* Heading */}
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6"
            variants={fadeInUp}
          >
            Your Trusted Partner in{' '}
            <span className="text-gradient-gold">Wealth</span>,{' '}
            <span className="text-secondary">Property</span> &{' '}
            <span className="text-sky">Financial Security</span>
          </motion.h1>

          {/* Subheading */}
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
            Expert financial guidance to help you build, protect, and grow your
            wealth with confidence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            variants={fadeInUp}
          >
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg shadow-glow animate-pulse-glow"
               onClick={() => {
    window.open(
      'https://wa.me/918423798699?text=Hello%2C%20I%20am%20interested%20in%20your%20financial%20and%20insurance%20services',
    '_blank'
    );
  }}
            >
              <Shield className="mr-2 h-5 w-5" />
              Get Free Consultation
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="
                group
                bg-transparent
                text-primary-foreground
                border-2 border-primary-foreground/60
                font-semibold
                px-8
                py-6
                text-lg
                transition-all
                duration-300
                hover:bg-primary-foreground
                hover:text-primary
                hover:shadow-lg
              "
              onClick={() =>
                document
                  .querySelector('#services')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-16 flex flex-wrap justify-center gap-8 text-primary-foreground/60 text-sm"
            variants={fadeInUp}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Client Focused</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Trusted by 200+ Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>100% Secure</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom wave (unchanged) */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};
