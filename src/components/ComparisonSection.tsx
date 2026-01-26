import { Check, X } from "lucide-react";

const ComparisonSection = () => {
  const comparisons = [
    {
      feature: "Specialists",
      elite: "Internationally trained super-specialists",
      local: "General dentists",
      chain: "Mixed experience",
    },
    {
      feature: "Technology",
      elite: "CBCT, CAD/CAM, AI, Laser",
      local: "Basic X-ray",
      chain: "Limited tech",
    },
    {
      feature: "Warranty",
      elite: "Lifetime warranty",
      local: "1-2 years",
      chain: "None",
    },
    {
      feature: "Emergency Care",
      elite: "24×7 with in-patient",
      local: "Limited hours",
      chain: "Limited hours",
    },
    {
      feature: "Same-Day Procedures",
      elite: true,
      local: false,
      chain: false,
    },
    {
      feature: "International Patients",
      elite: "Full concierge service",
      local: "Not available",
      chain: "Basic support",
    },
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
            The Elite Difference
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why Elite Dental Stands Apart
          </h2>
          <p className="text-muted-foreground text-lg">
            See how our commitment to excellence compares to other dental care options.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th className="text-left p-4 font-medium text-muted-foreground">Feature</th>
                <th className="p-4">
                  <div className="bg-gradient-gold text-primary px-6 py-3 rounded-t-xl font-serif font-bold text-lg">
                    Elite Dental
                  </div>
                </th>
                <th className="p-4">
                  <div className="bg-muted text-muted-foreground px-6 py-3 rounded-t-xl font-medium">
                    Local Clinic
                  </div>
                </th>
                <th className="p-4">
                  <div className="bg-muted text-muted-foreground px-6 py-3 rounded-t-xl font-medium">
                    Dental Chain
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, index) => (
                <tr key={index} className="border-b border-border">
                  <td className="p-4 font-medium text-foreground">{row.feature}</td>
                  <td className="p-4 text-center bg-gold/5">
                    {typeof row.elite === "boolean" ? (
                      row.elite ? (
                        <Check className="w-5 h-5 text-gold mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      )
                    ) : (
                      <span className="text-foreground font-medium">{row.elite}</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {typeof row.local === "boolean" ? (
                      row.local ? (
                        <Check className="w-5 h-5 text-gold mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      )
                    ) : (
                      <span className="text-muted-foreground">{row.local}</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {typeof row.chain === "boolean" ? (
                      row.chain ? (
                        <Check className="w-5 h-5 text-gold mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      )
                    ) : (
                      <span className="text-muted-foreground">{row.chain}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
