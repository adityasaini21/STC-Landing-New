import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from '@/lib/animations';

const leftColumn = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['New Hamraj Market', 'Kanpur Nagar, Uttar Pradesh 208001'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+91 7905130138', '+91 9897030027'],
  },
];

const rightColumn = [
  {
    icon: Mail,
    title: 'Email Us',
    details: ['stcwealthcare@info.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Mon - Sun: 9:00 AM - 7:00 PM'],
  },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-muted/50">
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
            Get In Touch
          </motion.span>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6"
            variants={fadeInUp}
          >
            Let's Start a Conversation
          </motion.h2>

          <motion.p
            className="text-muted-foreground text-lg"
            variants={fadeInUp}
          >
            Have questions about our services? Ready to start your financial
            journey? We're here to help.
          </motion.p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT COLUMN */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {leftColumn.map((item) => (
              <motion.div
                key={item.title}
                className="flex gap-4 p-6 min-h-[120px] rounded-2xl bg-card shadow-soft hover:shadow-medium transition-shadow"
                variants={fadeInLeft}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  {item.details.map((detail, i) => (
                    <p
                      key={i}
                      className="text-muted-foreground text-sm"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {rightColumn.map((item) => (
              <motion.div
                key={item.title}
                className="flex gap-4 p-6 min-h-[120px] rounded-2xl bg-card shadow-soft hover:shadow-medium transition-shadow"
                variants={fadeInRight}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  {item.details.map((detail, i) => (
                    <p
                      key={i}
                      className="text-muted-foreground text-sm"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
