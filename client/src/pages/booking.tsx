import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Booking() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Script for iframe height adjustment
    const handleMessage = (e: MessageEvent) => {
      const d = e.data || {};
      const ifrm = document.getElementById("appointy-iframe") as HTMLIFrameElement;
      
      if (ifrm) {
        if (d.type === "height") {
          ifrm.style.height = d.data + "px";
        }
        if (d.type === "scroll") {
          ifrm.scrollIntoView();
        }
      }
    };

    window.addEventListener("message", handleMessage);
    
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="flex items-center space-x-2 text-primary hover:text-primary-dark"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
            
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-primary">
                Book Your Appointment
              </h1>
              <p className="text-sm text-gray-600">
                Ajeet Mundan Barber Shop
              </p>
            </div>
            
            <div className="w-24"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Booking Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-primary to-dark text-white text-center">
            <h2 className="font-display text-3xl font-bold mb-2">
              Schedule Your Visit
            </h2>
            <p className="text-gray-200">
              Select your preferred date and time for professional barber services
            </p>
          </div>
          
          {/* Appointy Iframe */}
          <div className="p-0">
            <iframe
              id="appointy-iframe"
              className="no-border w-full"
              src="https://booking.appointy.com/ajeetpal?isgadget=1&autoheight=1"
              scrolling="no"
              style={{ border: 'none', minHeight: '600px' }}
              title="Book Appointment"
            />
          </div>
        </div>

        {/* Contact Info Below Booking */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="font-display text-xl font-semibold text-primary mb-4">
            Need Help with Booking?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 mb-2">
                <strong>Call us directly:</strong>
              </p>
              <p className="text-primary font-semibold">
                (510) 314-4971 • (510) 819-8653
              </p>
            </div>
            <div>
              <p className="text-gray-600 mb-2">
                <strong>Business Hours:</strong>
              </p>
              <p className="text-sm text-gray-600">
                Mon, Wed-Sat: 10:00 AM - 7:00 PM<br />
                Sunday: 10:00 AM - 7:00 PM<br />
                Tuesday: Closed
              </p>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Special Note:</strong> We have a separate space for kids Mundan. 
              Please mention this when booking if you need children's services.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}