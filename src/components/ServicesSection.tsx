import { Building2, Shield, Wallet, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const services = [
  {
    icon: Building2,
    title: 'Real Estate Services',
    description: 'Find your dream property or make smart investments with our expert real estate guidance. We help you navigate the market with confidence.',
    features: ['Property Consultation', 'Investment Analysis', 'Legal Support'],
    color: 'text-sky',
    bgColor: 'bg-sky/10',
  },
  {
    icon: Shield,
    title: 'Insurance Solutions',
    description: 'Protect what matters most with comprehensive insurance coverage tailored to your needs. Life, health, property, and more.',
    features: ['Life Insurance', 'Health Coverage', 'Property Insurance'],
    color: 'text-secondary',
    bgColor: 'bg-secondary/10',
  },
  {
    icon: Wallet,
    title: 'Loan & Financial Assistance',
    description: 'Access flexible loan options with competitive rates. From personal loans to business financing, we have you covered.',
    features: ['Personal Loans', 'Home Loans', 'Business Finance'],
    color: 'text-gold',
    bgColor: 'bg-gold/10',
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.span
            className="text-secondary font-semibold text-sm uppercase tracking-wider mb-4 block"
            variants={fadeInUp}
          >
            Our Services
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6"
            variants={fadeInUp}
          >
            Comprehensive Financial Solutions
          </motion.h2>
          <motion.p className="text-muted-foreground text-lg" variants={fadeInUp}>
            From property investments to financial security, we provide end-to-end solutions to help you achieve your goals.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <Card className="group relative overflow-hidden border-border/50 shadow-soft hover:shadow-large transition-all duration-500 hover:-translate-y-2 h-full">
                {/* Gradient accent top */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  index === 0 ? 'bg-gradient-to-r from-sky to-accent' :
                  index === 1 ? 'bg-gradient-to-r from-secondary to-emerald-light' :
                  'bg-gradient-to-r from-gold to-gold-light'
                }`} />

                <CardHeader className="pb-4">
                  <div className={`w-16 h-16 rounded-2xl ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <CardTitle className="text-xl font-display font-bold text-foreground">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          index === 0 ? 'bg-sky' :
                          index === 1 ? 'bg-secondary' :
                          'bg-gold'
                        }`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    className={`w-full justify-between font-semibold ${service.color} hover:${service.bgColor}`}
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
