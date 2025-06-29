import { Scissors, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Business Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Scissors className="text-dark text-lg" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">Ajeet Mundan</h3>
                <p className="text-sm text-gray-400">Barber Shop</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Professional barber services in Fremont, California. Experience quality cuts and
              grooming with traditional techniques and modern style.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-gray-300 hover:text-secondary transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-300 hover:text-secondary transition-colors text-left"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("hours")}
                  className="text-gray-300 hover:text-secondary transition-colors text-left"
                >
                  Business Hours
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-secondary transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-secondary">Contact Info</h4>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm flex items-start space-x-2">
                <MapPin className="text-secondary w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>40792 Fremont Blvd, Fremont, CA 94538</span>
              </p>
              <p className="text-gray-300 text-sm flex items-center space-x-2">
                <Phone className="text-secondary w-4 h-4 flex-shrink-0" />
                <span>(510) 314-4971</span>
              </p>
              <p className="text-gray-300 text-sm flex items-center space-x-2">
                <Mail className="text-secondary w-4 h-4 flex-shrink-0" />
                <span>info@fremontbarber.com</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Ajeet Mundan Barber Shop. All rights reserved. | Professional hair services in
            Fremont, California
          </p>
        </div>
      </div>
    </footer>
  );
}
