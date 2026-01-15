import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Mission */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-gold mb-3">
              Global Yoga Fest 2026
            </h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Organized by Universal Yoga Consciousness (UYCON) in association with Ahimsa Viswa Bharati.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><a href="#about" className="hover:text-gold transition-colors">About Festival</a></li>
              <li><a href="#programs" className="hover:text-gold transition-colors">Programs</a></li>
              <li><a href="#registration" className="hover:text-gold transition-colors">Registration</a></li>
              <li><a href="#expo" className="hover:text-gold transition-colors">Darshan Expo</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Important Dates */}
          <div>
            <h4 className="font-semibold mb-3">Important Dates</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Early Bird Deadline: <span className="text-gold">28th Feb 2026</span></li>
              <li>Abstract Submission: <span className="text-gold">28th Feb 2026</span></li>
              <li>Full Paper Deadline: <span className="text-gold">10th March 2026</span></li>
              <li>Festival Dates: <span className="text-gold">21st-27th March 2026</span></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/60">
            © {currentYear} Universal Yoga Consciousness. All rights reserved.
          </p>
          <p className="text-sm text-background/60 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-lotus inline" /> for World Peace
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
