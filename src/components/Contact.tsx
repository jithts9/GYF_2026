import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import lotusPattern from "@/assets/lotus-pattern.png";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-earth text-primary-foreground relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img
          src={lotusPattern}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-medium tracking-wider uppercase text-sm">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Venue */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
          >
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-3">Venue</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              <strong>World Peace Centre</strong><br />
              Ahimsa Viswa Bharati<br />
              Sector 39, Gurugram<br />
              Haryana – 112003, India
            </p>
          </motion.div>

          {/* Kerala HQ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
          >
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-3">UYCON Headquarters</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              <strong>Yoga Bhavan</strong><br />
              Opp. Industrial Estate<br />
              Ikkandawarrier Road, Ollur P.O<br />
              Thrissur, Kerala – 680306
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
          >
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-3">Contact</h3>
            <div className="space-y-3 text-primary-foreground/80">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91-9447774143</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91-6282440784</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:globalyogafestindia@gmail.com" className="hover:text-gold transition-colors underline-offset-2 hover:underline">
                  globalyogafestindia@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            For registration queries, paper submissions, and general inquiries, please reach out to us via email or phone. We look forward to welcoming you to the Global Yoga Fest 2026!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="bg-gold text-earth hover:bg-gold/90">
              <a href="mailto:globalyogafestindia@gmail.com">Email Us</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <a href="tel:+919447774143">Call Now</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
