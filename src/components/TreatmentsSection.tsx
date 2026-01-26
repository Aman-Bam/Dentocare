import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TreatmentsSection = () => {
  const navigate = useNavigate();

  const treatments = [
    {
      name: "Hollywood Smile Makeover",
      description: "Natural, celebrity-like smile in 2-3 visits",
      features: ["Premium Veneers", "Professional Whitening", "Gum Contouring", "Digital Smile Preview"],
      price: "₹1,50,000",
      popular: true,
    },
    {
      name: "All-on-4 Full Mouth Implants",
      description: "Complete teeth in a day with lifetime warranty",
      features: ["4-6 Titanium Implants", "Fixed Prosthesis", "Lifetime Warranty", "Same-Day Function"],
      price: "₹3,00,000",
      popular: false,
    },
    {
      name: "Invisible Aligners",
      description: "Straight teeth in 6-12 months, no metal braces",
      features: ["Clear Aligners", "3D Treatment Plan", "Monthly Refinements", "Retainers Included"],
      price: "₹80,000",
      popular: false,
    },
    {
      name: "Digital Smile Design",
      description: "See your new smile before treatment starts",
      features: ["3D Smile Simulation", "Before/After Preview", "Treatment Roadmap", "Expert Consultation"],
      price: "FREE",
      popular: false,
    },
  ];

  return (
    <section id="treatments" className="section-padding bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
            Premium Treatments
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Transform Your Smile Today
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our signature treatments designed to give you the smile you've always dreamed of,
            backed by world-class expertise and lifetime guarantees.
          </p>
        </div>

        {/* Treatment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment, index) => (
            <div
              key={index}
              className={`luxury-card p-6 relative overflow-hidden ${treatment.popular ? "ring-2 ring-gold" : ""
                }`}
            >
              {treatment.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-gold text-primary text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className="font-serif text-xl font-semibold text-foreground mb-2 pr-16">
                {treatment.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                {treatment.description}
              </p>

              <ul className="space-y-3 mb-6">
                {treatment.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-foreground">
                    <Check className="w-4 h-4 text-gold flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-border">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <span className="text-xs text-muted-foreground">Starting from</span>
                    <p className="font-serif text-2xl font-bold text-foreground">
                      {treatment.price}
                    </p>
                  </div>
                </div>
                <Button
                  variant={treatment.popular ? "gold" : "goldOutline"}
                  className="w-full"
                  onClick={() => navigate('/book-appointment')}
                >
                  Book Consultation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TreatmentsSection;
