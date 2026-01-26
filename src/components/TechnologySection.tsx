import { Cpu, Scan, Zap, Monitor } from "lucide-react";
import technologyImage from "@/assets/technology.jpg";

const TechnologySection = () => {
  const technologies = [
    {
      icon: Scan,
      title: "3D CBCT Imaging",
      description: "Ultra-precise 3D scans for accurate diagnosis and treatment planning",
    },
    {
      icon: Cpu,
      title: "CAD/CAM Lab",
      description: "Same-day crowns and restorations with computer-aided precision",
    },
    {
      icon: Zap,
      title: "Laser Dentistry",
      description: "Minimally invasive procedures with faster healing times",
    },
    {
      icon: Monitor,
      title: "AI Diagnostics",
      description: "Advanced AI-powered analysis for predictive dental care",
    },
  ];

  return (
    <section id="technology" className="section-padding bg-gradient-premium text-cream">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
              Innovation & Technology
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              The Future of Dentistry is Here
            </h2>
            <p className="text-cream/80 text-lg mb-8">
              We use the same advanced technology as top clinics in the USA & Europe,
              at a fraction of the cost. Experience precision, comfort, and faster results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {technologies.map((tech, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <tech.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-cream mb-1">{tech.title}</h3>
                    <p className="text-cream/70 text-sm">{tech.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={technologyImage}
                alt="Advanced dental technology - CBCT scanner and CAD/CAM equipment"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elevated">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center">
                  <span className="font-serif font-bold text-xl text-primary">99%</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Success Rate</p>
                  <p className="text-sm text-muted-foreground">On implant procedures</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
