import { Button } from "@/components/ui/button";
import { Plane, Hotel, Car, HeartHandshake, Globe, Percent } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TourismSection = () => {
  const navigate = useNavigate();
  const features = [
    { icon: Percent, text: "Save 60-70% vs USA/UK prices" },
    { icon: HeartHandshake, text: "Personalized treatment coordinator" },
    { icon: Plane, text: "Visa assistance & documentation" },
    { icon: Car, text: "Free airport pickup & drop" },
    { icon: Hotel, text: "Partnered luxury hotels nearby" },
    { icon: Globe, text: "Multi-language support staff" },
  ];

  return (
    <section id="tourism" className="section-padding bg-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
              International Patients
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Dental Tourism in India
            </h2>
            <p className="text-muted-foreground text-lg mb-4">
              Get world-class dental care at 1/3rd the cost of USA, UK, or Europe.
              Combine your treatment with a memorable Indian holiday experience.
            </p>
            <p className="text-muted-foreground mb-8">
              We've successfully treated patients from over 25 countries including UAE,
              Saudi Arabia, UK, USA, Australia, and more. Our dedicated international
              patient team ensures a seamless experience from inquiry to recovery.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-foreground text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <Button variant="gold" size="lg" onClick={() => navigate('/book-appointment')}>
              Get Free Treatment Plan + Holiday Quote
            </Button>
          </div>

          {/* Comparison Card */}
          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
              Cost Comparison
            </h3>
            <div className="space-y-4">
              {[
                { treatment: "Hollywood Smile (8 Veneers)", usa: "$16,000", india: "₹1,50,000 (~$1,800)" },
                { treatment: "Full Mouth Implants (All-on-4)", usa: "$50,000", india: "₹3,00,000 (~$3,600)" },
                { treatment: "Invisalign Treatment", usa: "$8,000", india: "₹80,000 (~$960)" },
              ].map((item, index) => (
                <div key={index} className="p-4 bg-secondary rounded-lg">
                  <p className="font-medium text-foreground mb-2">{item.treatment}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">USA: <span className="line-through">{item.usa}</span></span>
                    <span className="text-gold font-semibold">India: {item.india}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gold/10 rounded-lg border border-gold/20">
              <p className="text-center text-foreground font-medium">
                Save up to <span className="text-gold font-bold text-xl">70%</span> on your dental care
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourismSection;
