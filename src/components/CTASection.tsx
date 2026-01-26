import { Button } from "@/components/ui/button";
import { Calendar, MessageCircle, Phone, Shield, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();
  return (
    <section id="contact" className="section-padding bg-gradient-premium text-cream">
      <div className="container-luxury">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 text-gold mb-8">
            <Gift className="w-4 h-4" />
            <span className="text-sm font-medium">Limited Time Offer</span>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Book Your Free Consultation Today
          </h2>
          <p className="text-cream/80 text-lg mb-4 max-w-2xl mx-auto">
            Get a complimentary 3D Smile Design preview and personalized treatment plan.
            See your new smile before you commit!
          </p>

          {/* Value Props */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-cream/80">
              <Shield className="w-5 h-5 text-gold" />
              <span>No Hidden Charges</span>
            </div>
            <div className="flex items-center gap-2 text-cream/80">
              <Shield className="w-5 h-5 text-gold" />
              <span>Lifetime Warranty</span>
            </div>
            <div className="flex items-center gap-2 text-cream/80">
              <Shield className="w-5 h-5 text-gold" />
              <span>0% EMI Available</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <Button variant="hero" size="xl" onClick={() => navigate('/book-appointment')}>
              <Calendar className="w-5 h-5" />
              Book Free Consultation
            </Button>
            <Button
              variant="whatsapp"
              size="xl"
              onClick={() => window.open('https://wa.me/919259269317?text=Hi%20Dentocare!%20I%27m%20interested%20in%20the%20free%20consultation%20offer.', '_blank')}
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Now
            </Button>
          </div>

          {/* Phone */}
          <a
            href="tel:+919259269317"
            className="inline-flex items-center gap-2 text-cream/80 hover:text-cream transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="text-lg">Or call us: +91 92592 69317</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
