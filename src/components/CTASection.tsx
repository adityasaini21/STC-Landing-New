import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export const CTASection = () => {
  return (
    <section className="py-20 lg:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-navy-dark to-primary" />

      {/* Decorative patterns */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 20%, hsl(160 84% 35% / 0.4) 0%, transparent 40%),
                           radial-gradient(circle at 90% 80%, hsl(45 80% 55% / 0.3) 0%, transparent 40%)`,
        }}
      />

      <motion.div
        className="container mx-auto px-4 relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={staggerContainer}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6 leading-tight"
            variants={fadeInUp}
          >
            Let&apos;s Build Your{' '}
            <span className="text-gradient-gold">Financial Future</span>{' '}
            Together
          </motion.h2>

          {/* Subtext */}
          <motion.p
            className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Take the first step towards financial freedom. Our experts are ready
            to help you create a personalized plan for your success.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
          >
            {/* Primary CTA */}
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg shadow-glow"
              onClick={() =>
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <Phone className="mr-2 h-5 w-5" />
              Contact Us Today
            </Button>

            {/* Secondary CTA — FIXED */}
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
              View Our Services
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
