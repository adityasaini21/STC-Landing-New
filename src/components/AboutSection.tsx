import { Target, Eye, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, scaleIn, staggerContainer } from '@/lib/animations';
import logo from '@/assets/stc-logo.png';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInLeft}
          >
            <div className="relative bg-gradient-to-br from-primary via-navy-dark to-primary rounded-3xl p-12 overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/20 rounded-full blur-2xl" />

              <img
                src={logo}
                alt="STC Wealth Care"
                className="relative z-10 w-full max-w-sm mx-auto drop-shadow-2xl"
              />
            </div>

            {/* Floating card */}
            <motion.div
              className="absolute -bottom-6 -right-6 md:right-6 bg-card rounded-2xl shadow-large p-6 max-w-xs"
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">98%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.span
              className="text-secondary font-semibold text-sm uppercase tracking-wider mb-4 block"
              variants={fadeInRight}
            >
              About STC Wealth Care
            </motion.span>
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight"
              variants={fadeInRight}
            >
              Your Partner in{' '}
              <span className="text-primary">Long-Term</span>{' '}
              Wealth Planning
            </motion.h2>
            <motion.p className="text-muted-foreground text-lg mb-6" variants={fadeInRight}>
              STC Wealth Care was founded with a singular mission: to make professional financial services accessible to everyone. With over 15 years of experience, we have helped thousands of families and businesses achieve their financial goals.
            </motion.p>
            <motion.p className="text-muted-foreground mb-8" variants={fadeInRight}>
              Our comprehensive approach combines real estate expertise, insurance solutions, and financial assistance to create a holistic wealth management experience. We believe in building lasting relationships based on trust, transparency, and results.
            </motion.p>

            {/* Mission & Vision */}
            <motion.div className="space-y-6" variants={staggerContainer}>
              <motion.div className="flex gap-4" variants={fadeInUp}>
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Our Mission</h3>
                  <p className="text-muted-foreground text-sm">
                    To empower individuals and businesses with the knowledge and tools to make informed financial decisions and build lasting wealth.
                  </p>
                </div>
              </motion.div>

              <motion.div className="flex gap-4" variants={fadeInUp}>
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Our Vision</h3>
                  <p className="text-muted-foreground text-sm">
                    To become India's most trusted financial services partner, known for our integrity, expertise, and unwavering commitment to client success.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
