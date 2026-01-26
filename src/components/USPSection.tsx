import { Users, Award, Clock, Shield, Sparkles, Heart } from "lucide-react";

const USPSection = () => {
  const usps = [
    {
      icon: Users,
      title: "10+ Specialties",
      description: "All dental services under one roof with super-specialists for each",
    },
    {
      icon: Award,
      title: "Internationally Trained",
      description: "Doctors trained in USA, Germany, UK with global certifications",
    },
    {
      icon: Shield,
      title: "Lifetime Warranty",
      description: "Complete peace of mind with lifetime warranty on implants & crowns",
    },
    {
      icon: Clock,
      title: "Same-Day Solutions",
      description: "Get crowns, implants & smile makeovers in just one visit",
    },
    {
      icon: Sparkles,
      title: "Advanced Technology",
      description: "In-house CBCT, CAD/CAM lab, AI diagnostics & laser dentistry",
    },
    {
      icon: Heart,
      title: "24×7 Emergency Care",
      description: "Round-the-clock emergency services with in-patient facilities",
    },
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
            Why Choose Elite Dental
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Excellence in Every Detail
          </h2>
          <p className="text-muted-foreground text-lg">
            We combine world-class expertise with cutting-edge technology to deliver
            unparalleled dental care that transforms lives.
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp, index) => (
            <div
              key={index}
              className="luxury-card p-8 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <usp.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {usp.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPSection;
