import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, Phone, MessageCircle, ArrowLeft, Home } from "lucide-react";

const BookingSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-elegant p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-4">
            Booking Confirmed!
          </h1>
          
          <p className="text-foreground/70 mb-8">
            Thank you for choosing Elite Dental Hospital. We've received your appointment request and sent you a confirmation email.
          </p>

          {/* What's Next */}
          <div className="bg-gradient-premium rounded-xl p-6 mb-8 text-left">
            <h3 className="text-gold font-semibold mb-4">What happens next?</h3>
            <ul className="space-y-3 text-cream/90 text-sm">
              <li className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>Our team will call you within 24 hours to confirm your appointment</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>Check your email for booking details and pre-visit instructions</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>Need urgent help? Call us at +91 92592 69317</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              variant="gold" 
              className="flex-1"
              onClick={() => navigate("/")}
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
            <a 
              href="https://wa.me/919259269317?text=Hi%2C%20I%20just%20booked%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="whatsapp" className="w-full">
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>

        {/* Footer Link */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 w-full mt-6 text-foreground/60 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to website
        </button>
      </div>
    </div>
  );
};

export default BookingSuccess;
