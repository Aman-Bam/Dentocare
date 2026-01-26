import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";

const DoctorsSection = () => {
  const navigate = useNavigate();

  const doctors = [
    {
      image: doctor1,
      name: "Dr. Arjun Sharma",
      degree: "MDS Implantologist & Oral Surgeon",
      experience: "15+ years experience",
      expertise: "Trained in USA, 5000+ implants placed",
      specialties: ["Full Mouth Implants", "Bone Grafting", "Oral Surgery"],
    },
    {
      image: doctor2,
      name: "Dr. Priya Mehta",
      degree: "MDS Prosthodontist & Cosmetic Dentist",
      experience: "12+ years experience",
      expertise: "Trained in Germany, Hollywood smile specialist",
      specialties: ["Smile Makeovers", "Veneers", "Digital Smile Design"],
    },
  ];

  return (
    <section id="doctors" className="section-padding bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
            Our Specialists
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Meet Our World-Class Dental Experts
          </h2>
          <p className="text-muted-foreground text-lg">
            Our team of internationally trained super-specialists brings decades of experience
            and thousands of successful procedures to ensure you receive the best care possible.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doctor, index) => (
            <div key={index} className="luxury-card overflow-hidden group">
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={doctor.image}
                  alt={`${doctor.name} - ${doctor.degree}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-1">
                  {doctor.name}
                </h3>
                <p className="text-gold font-medium mb-2">{doctor.degree}</p>
                <p className="text-muted-foreground text-sm mb-4">
                  {doctor.experience} • {doctor.expertise}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {doctor.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <Button variant="goldOutline" className="w-full" onClick={() => navigate('/book-appointment')}>
                  <Calendar className="w-4 h-4" />
                  Book with {doctor.name.split(" ")[1]}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
