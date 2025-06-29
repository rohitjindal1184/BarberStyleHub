import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, User, Play, Info } from "lucide-react";
import { useLocation } from "wouter";

const professionalTools = [
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
  "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
  "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
];

export default function Contact() {
  const [, setLocation] = useLocation();
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
            Contact Us
          </h2>
          <p className="text-xl text-gray-600">
            Visit us or get in touch to schedule your appointment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-gradient-to-r from-primary to-dark text-white">
              <CardContent className="p-8">
                <h3 className="font-display text-2xl font-semibold mb-6">Get In Touch</h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-secondary text-xl mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg">Address</h4>
                      <p className="text-gray-200">
                        40792 Fremont Blvd, Fremont
                        <br />
                        California 94538
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="text-secondary text-xl mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg">Phone</h4>
                      <p className="text-gray-200">(510) 314-4971 • (510) 819-8653</p>
                      <p className="text-sm text-gray-300">(Call & Text)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="text-secondary text-xl mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg">Email</h4>
                      <a
                        href="mailto:info@fremontbarber.com"
                        className="text-secondary hover:text-yellow-400 transition-colors"
                      >
                        info@fremontbarber.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <User className="text-secondary text-xl mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg">Owner</h4>
                      <p className="text-gray-200">Mr. Ajeet Pal</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white border-opacity-20">
                  <button className="inline-flex items-center space-x-2 text-secondary hover:text-yellow-400 transition-colors">
                    <Play className="w-4 h-4" />
                    <span>View Official Video</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Professional Tools Gallery */}
            <Card className="bg-gray-50">
              <CardContent className="p-8">
                <h3 className="font-display text-2xl font-semibold text-primary mb-6">
                  Professional Equipment
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {professionalTools.map((image, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg bg-cover bg-center"
                      style={{ backgroundImage: `url(${image})` }}
                    ></div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Section */}
          <div className="space-y-6">
            <Card className="bg-gray-50 shadow-lg h-96">
              <CardContent className="p-0 h-full">
                {/* Interactive map placeholder */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-lg">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-primary mb-4 mx-auto" />
                    <p className="text-gray-600 font-medium">Interactive Map</p>
                    <p className="text-sm text-gray-500">
                      40792 Fremont Blvd, Fremont, CA 94538
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Special Note */}
            <Card className="bg-accent bg-opacity-10 border border-accent border-opacity-20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Info className="text-accent text-xl mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-accent mb-2">Special Services</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Due to safety reasons, we have a separate space for kids Mundan. Please
                      call ahead to schedule appointments for children's services.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="text-center space-y-4">
              <Button
                onClick={() => setLocation("/booking")}
                className="bg-secondary hover:bg-yellow-500 text-dark px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto"
              >
                Book Online Now
              </Button>
              <div className="text-sm text-gray-600">or</div>
              <Button
                asChild
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 w-full sm:w-auto"
              >
                <a href="tel:+15103144971" className="inline-flex items-center space-x-3">
                  <Phone className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
