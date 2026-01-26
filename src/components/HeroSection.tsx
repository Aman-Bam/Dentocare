import { Button } from "@/components/ui/button";
import { MessageCircle, Calendar, Award, Star, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-dental.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  const trustBadges = [
    { icon: Shield, text: "ISO 9001:2015 Certified" },
    { icon: Award, text: "Ranked No. 1 in Chandigarh" },
    { icon: Star, text: "2nd Best in World (GCR)" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Elite Dental Hospital - Luxury dental clinic interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/60" />
      </div>

      {/* Content */}
      <div className="container-luxury relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 text-gold mb-6 animate-fade-in">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">India's No. 1 Dental Hospital</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6 animate-fade-in-up">
            World-Class Implants,{" "}
            <span className="text-gradient-gold">Hollywood Smile</span> Makeovers
            & Invisible Aligners
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-cream/80 mb-8 max-w-2xl animate-fade-in-up stagger-1">
            Experience luxury dental care with internationally trained specialists,
            cutting-edge technology, and lifetime warranty on major treatments.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up stagger-2">
            <Button variant="hero" size="xl" onClick={() => navigate('/book-appointment')}>
              <Calendar className="w-5 h-5" />
              Book Free Consultation + 3D Smile Design
            </Button>
            <a
              href="https://wa.me/919259269317?text=Hi%2C%20I%27d%20like%20to%20book%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="heroOutline" size="xl">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </Button>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 animate-fade-in-up stagger-3">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-cream/10 backdrop-blur-sm border border-cream/20"
              >
                <badge.icon className="w-5 h-5 text-gold" />
                <span className="text-sm font-medium text-cream">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
