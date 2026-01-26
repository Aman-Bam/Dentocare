import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MessageSquare,
  Sparkles,
  Shield,
  Award,
  CheckCircle2,
  Send
} from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/client";

const treatments = [
  "Hollywood Smile Makeover",
  "All-on-4 Full Mouth Implants",
  "Invisible Aligners",
  "Digital Smile Design",
  "Dental Veneers",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Dental Crowns & Bridges",
  "Gum Treatment",
  "Pediatric Dentistry",
  "Other",
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
];

const BookAppointment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: "",
    timeSlot: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim() || formData.name.length > 100) {
      toast({
        title: "Invalid Name",
        description: "Please enter a valid name (max 100 characters)",
        variant: "destructive",
      });
      return;
    }

    if (!formData.phone.trim() || !/^[0-9+\-\s]{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      toast({
        title: "Invalid Phone",
        description: "Please enter a valid phone number",
        variant: "destructive",
      });
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    if (!formData.treatment) {
      toast({
        title: "Treatment Required",
        description: "Please select a treatment",
        variant: "destructive",
      });
      return;
    }

    if (!date) {
      toast({
        title: "Date Required",
        description: "Please select a preferred date",
        variant: "destructive",
      });
      return;
    }

    if (!formData.timeSlot) {
      toast({
        title: "Time Required",
        description: "Please select a preferred time",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("book-appointment", {
        body: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          treatment: formData.treatment,
          preferred_date: format(date, "yyyy-MM-dd"),
          preferred_time: formData.timeSlot,
          message: formData.message.trim(),
        },
      });

      if (error) throw error;

      toast({
        title: "Booking Successful!",
        description: "We'll contact you within 24 hours to confirm.",
      });

      navigate("/booking-success");
    } catch (error: any) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-navy/95 backdrop-blur-md py-4 sticky top-0 z-50">
        <div className="container-luxury flex items-center justify-between">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-cream hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
          <div className="font-serif text-xl text-cream">
            Elite <span className="text-gold">Dental</span>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-premium py-12 md:py-16">
        <div className="container-luxury text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 text-gold mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Free 3D Smile Design Included</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-cream mb-4">
            Book Your Consultation
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto">
            Take the first step towards your dream smile. Our specialists are ready to create your personalized treatment plan.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-elegant p-6 md:p-10">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-2">
                  Schedule Your Visit
                </h2>
                <p className="text-foreground/60 mb-8">
                  Fill in your details and we'll confirm your appointment within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-navy flex items-center gap-2">
                        <User className="w-4 h-4 text-gold" />
                        Full Name *
                      </label>
                      <Input
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="h-12 border-navy/20 focus:border-gold focus:ring-gold/20"
                        maxLength={100}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-navy flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gold" />
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="h-12 border-navy/20 focus:border-gold focus:ring-gold/20"
                        maxLength={15}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-navy flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gold" />
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="h-12 border-navy/20 focus:border-gold focus:ring-gold/20"
                      maxLength={255}
                      required
                    />
                  </div>

                  {/* Treatment Selection */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-navy flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-gold" />
                      Select Treatment *
                    </label>
                    <Select onValueChange={(value) => handleInputChange("treatment", value)}>
                      <SelectTrigger className="h-12 border-navy/20 focus:border-gold focus:ring-gold/20">
                        <SelectValue placeholder="Choose your treatment" />
                      </SelectTrigger>
                      <SelectContent>
                        {treatments.map((treatment) => (
                          <SelectItem key={treatment} value={treatment}>
                            {treatment}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date & Time */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-navy flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-gold" />
                        Preferred Date *
                      </label>
                      <div className="border border-navy/20 rounded-lg p-3 bg-white">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => date < new Date() || date.getDay() === 0}
                          className="rounded-md pointer-events-auto"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-navy flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gold" />
                        Preferred Time *
                      </label>
                      <Select onValueChange={(value) => handleInputChange("timeSlot", value)}>
                        <SelectTrigger className="h-12 border-navy/20 focus:border-gold focus:ring-gold/20">
                          <SelectValue placeholder="Select time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>
                              {slot}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-foreground/50 mt-2">
                        Clinic hours: Mon-Sat, 9 AM - 7 PM
                      </p>

                      {date && (
                        <div className="mt-4 p-4 bg-gold/10 rounded-lg border border-gold/20">
                          <p className="text-sm text-navy font-medium">Selected Date:</p>
                          <p className="text-gold font-semibold">
                            {format(date, "EEEE, MMMM d, yyyy")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-navy flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-gold" />
                      Additional Message (Optional)
                    </label>
                    <Textarea
                      placeholder="Tell us about your dental concerns or any specific requirements..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="min-h-[120px] border-navy/20 focus:border-gold focus:ring-gold/20"
                      maxLength={1000}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    variant="gold" 
                    size="xl" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Booking..."
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Book Appointment
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-foreground/50">
                    By booking, you agree to our privacy policy. Your information is secure and confidential.
                  </p>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Why Book Card */}
              <div className="bg-gradient-premium rounded-2xl p-6 text-cream">
                <h3 className="font-serif text-xl font-bold mb-4">
                  What You'll Get
                </h3>
                <ul className="space-y-4">
                  {[
                    "Free 3D Smile Design Preview",
                    "Personalized Treatment Plan",
                    "Transparent Cost Estimate",
                    "No Hidden Charges",
                    "Lifetime Warranty Discussion",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                      <span className="text-cream/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust Badges */}
              <div className="bg-white rounded-2xl shadow-elegant p-6">
                <h3 className="font-serif text-lg font-bold text-navy mb-4">
                  Why Trust Us
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm">ISO 9001:2015 Certified</p>
                      <p className="text-xs text-foreground/50">Quality Assured</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm">No. 1 in Chandigarh</p>
                      <p className="text-xs text-foreground/50">Times Health Survey</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm">10,000+ Happy Patients</p>
                      <p className="text-xs text-foreground/50">From 25+ Countries</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-skyBlue/30 rounded-2xl p-6 border border-skyBlue">
                <h3 className="font-serif text-lg font-bold text-navy mb-3">
                  Need Help?
                </h3>
                <p className="text-sm text-foreground/70 mb-4">
                  Our team is available to assist you with any questions.
                </p>
                <a
                  href="tel:+919259269317"
                  className="flex items-center gap-2 text-navy font-medium hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +91 92592 69317
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy py-6 text-center">
        <p className="text-cream/60 text-sm">
          © 2024 Elite Dental Hospital. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default BookAppointment;
