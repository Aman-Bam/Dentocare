import { Star, Quote, MapPin } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Dubai, UAE",
      rating: 5,
      treatment: "Hollywood Smile Makeover",
      quote: "Flying from Dubai for my smile makeover was the best decision I ever made. The results exceeded my expectations, and the cost was a third of what I was quoted back home!",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    {
      name: "Raj Patel",
      location: "London, UK",
      rating: 5,
      treatment: "Full Mouth Implants",
      quote: "After years of struggling with dentures, I finally have a permanent solution. Dr. Sharma and his team were exceptional. The 24-hour support made me feel so comfortable.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    {
      name: "Priya Gupta",
      location: "New Delhi, India",
      rating: 5,
      treatment: "Invisible Aligners",
      quote: "I was skeptical about aligners, but the 3D preview convinced me. Six months later, I have the perfect smile I always wanted. Worth every rupee!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Happy Patients" },
    { number: "25+", label: "Countries Served" },
    { number: "4.9", label: "Google Rating" },
    { number: "15+", label: "Years Experience" },
  ];

  return (
    <section id="testimonials" className="section-padding bg-secondary">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-medium text-sm tracking-wider uppercase mb-4 block">
            Patient Stories
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Real Transformations, Real Stories
          </h2>
          <p className="text-muted-foreground text-lg">
            Join thousands of patients from around the world who have transformed
            their smiles and their lives at Elite Dental Hospital.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 luxury-card">
              <p className="font-serif text-3xl md:text-4xl font-bold text-gold mb-2">
                {stat.number}
              </p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="luxury-card p-6">
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-gold/30 mb-4" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Treatment Badge */}
              <div className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-medium rounded-full mb-6">
                {testimonial.treatment}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
