import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

const Footer = () => {
  const services = [
    "Dental Implants",
    "Hollywood Smile",
    "Invisible Aligners",
    "Root Canal",
    "Cosmetic Dentistry",
    "Pediatric Dentistry",
  ];

  const quickLinks = [
    { label: "About Us", href: "#" },
    { label: "Our Doctors", href: "#doctors" },
    { label: "Technology", href: "#technology" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-primary font-serif font-bold text-xl">E</span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl">Elite Dental</h3>
                <p className="text-xs text-primary-foreground/60 tracking-wider">HOSPITAL</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              India's premier dental hospital offering world-class treatments
              with internationally trained specialists and cutting-edge technology.
            </p>
            {/* Certifications */}
            <div className="flex gap-3">
              <div className="px-3 py-1 bg-gold/20 text-gold text-xs font-medium rounded-full">
                ISO 9001:2015
              </div>
              <div className="px-3 py-1 bg-gold/20 text-gold text-xs font-medium rounded-full">
                GCR Rated
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#treatments"
                    className="text-primary-foreground/70 hover:text-gold transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Elite Plaza, Sector 17,<br />Chandigarh, India - 160017
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="tel:+919259269317" className="text-primary-foreground/70 hover:text-gold text-sm">
                  +91 92592 69317
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="mailto:info@elitedental.in" className="text-primary-foreground/70 hover:text-gold text-sm">
                  info@elitedental.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Mon - Sat: 9:00 AM - 8:00 PM<br />
                  Emergency: 24×7
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-luxury py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © 2026 Elite Dental Hospital. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-primary-foreground/50 hover:text-gold">Privacy Policy</a>
            <a href="#" className="text-primary-foreground/50 hover:text-gold">Terms of Service</a>
            <a href="#" className="text-primary-foreground/50 hover:text-gold">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
