import { CheckCircle, Users, Lock, HeartHandshake, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '@/lib/animations';

const reasons = [
  {
    icon: Award,
    title: 'Expert Financial Guidance',
    description: 'Our team of certified professionals brings decades of combined experience to guide your financial decisions.',
  },
  {
    icon: Lock,
    title: 'Transparent & Secure Processes',
    description: 'Complete transparency in every transaction with bank-grade security for your sensitive information.',
  },
  {
    icon: HeartHandshake,
    title: 'Client-First Approach',
    description: 'Your goals are our priority. We tailor every solution to fit your unique financial situation and aspirations.',
  },
  {
    icon: Users,
    title: 'End-to-End Support',
    description: 'From initial consultation to final execution, our dedicated team supports you at every step of your journey.',
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section id="why-us" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.span
              className="text-secondary font-semibold text-sm uppercase tracking-wider mb-4 block"
              variants={fadeInLeft}
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight"
              variants={fadeInLeft}
            >
              Building Trust Through{' '}
              <span className="text-secondary">Excellence</span>
            </motion.h2>
            <motion.p className="text-muted-foreground text-lg mb-8" variants={fadeInLeft}>
              At STC Wealth Care, we believe that financial success is built on a foundation of trust, expertise, and personalized attention. Here's why thousands of clients choose us as their financial partner.
            </motion.p>

            {/* Stats */}
            <motion.div className="grid grid-cols-3 gap-6" variants={fadeInLeft}>
              <div className="text-center p-4 rounded-xl bg-card shadow-soft">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-card shadow-soft">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-card shadow-soft">
                <div className="text-3xl md:text-4xl font-bold text-gold mb-1">₹50Cr+</div>
                <div className="text-sm text-muted-foreground">Assets Managed</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Reasons Grid */}
          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {reasons.map((reason) => (
              <motion.div
                key={reason.title}
                className="group p-6 rounded-2xl bg-card shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
                variants={fadeInRight}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <reason.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          className="mt-20 pt-12 border-t border-border"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={staggerContainer}
        >
          <motion.div className="flex flex-wrap justify-center items-center gap-8 md:gap-16" variants={fadeInUp}>
            {['Verified Business', 'Data Protected', 'Certified Advisors', 'Secure Transactions'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">{badge}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
