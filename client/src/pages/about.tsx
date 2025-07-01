import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone, Mail, Clock, Award, Users, Scissors } from "lucide-react";
import { useLocation } from "wouter";
// Using a professional barber image from Unsplash
const ajeetPaulImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";

export default function About() {
  const [, setLocation] = useLocation();

  const scrollToSection = (sectionId: string) => {
    setLocation("/");
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const achievements = [
    {
      icon: Award,
      title: "Licensed Professional",
      description: "Certified barber with years of training and expertise"
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "Serving the diverse Fremont community since 2018"
    },
    {
      icon: Scissors,
      title: "Master Craftsman",
      description: "Expert in traditional and modern barbering techniques"
    }
  ];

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
                About Us
              </h1>
              <p className="text-sm text-gray-600">
                Meet the Master Behind the Craft
              </p>
            </div>
            
            <div className="w-24"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Where traditional barbering meets modern excellence in the heart of Fremont
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Ajeet Paul Profile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="order-2 lg:order-1">
              <Card className="h-full">
                <CardContent className="p-8">
                  <h2 className="font-display text-3xl font-bold text-primary mb-6">
                    Meet Ajeet Paul
                  </h2>
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>
                      <strong>Owner of Ajeet Mundan & Barber Shop</strong>, hails from Ludhiana, Punjab. 
                      Much like many immigrants, Ajeet immigrated to the United States in 2004 with an 
                      entrepreneurial dream.
                    </p>
                    <p>
                      He joined Circle of Independent Learning Charter School to get his GED, while studying 
                      he worked full time as a retail clerk and then at Axygen. After acquiring his Barber's 
                      license, Ajeet worked at a prince Barber Shop in Fremont.
                    </p>
                    <p>
                      Ajeet spent years mastering the art of barbering, and then opened Ajeet Mundan 
                      &Barber Shop in June of 2018. The neighborhood enjoys new Hollywood and Bollywood movies. 
                      Ajeet's expertise in the skin, facial hair and grooming needs of men is unmatched.
                    </p>
                    <p>
                      His past work experience includes truck driving. Ajeet Paul can be found exploring 
                      the local Bay Area. Ajeet Paul has developed a keen eye for facial and head hair 
                      and is an expert on what styles suit different face styles.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="order-1 lg:order-2">
              <Card className="overflow-hidden h-full">
                <CardContent className="p-0">
                  <img
                    src={ajeetPaulImage}
                    alt="Ajeet Paul - Owner and Master Barber"
                    className="w-full h-full object-cover min-h-[400px]"
                  />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Achievements */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
                Our Excellence
              </h2>
              <p className="text-xl text-gray-600">
                What sets us apart in the barbering industry
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <achievement.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-primary mb-3">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Business Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <Card className="bg-gradient-to-r from-primary to-dark text-white">
              <CardContent className="p-8">
                <h3 className="font-display text-2xl font-semibold mb-6">Visit Our Shop</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-secondary text-xl mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg">Address</h4>
                      <p className="text-gray-200">
                        40792 Fremont Blvd, Fremont<br />
                        California 94538
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="text-secondary text-xl mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg">Phone</h4>
                      <p className="text-gray-200">(510) 314-4971 • (510) 513-9553</p>
                      <p className="text-sm text-gray-300">(Call & Text)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="text-secondary text-xl mt-1 flex-shrink-0" />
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
                    <Clock className="text-secondary text-xl mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg">Business Hours</h4>
                      <div className="text-gray-200 text-sm">
                        <p>Sunday, Monday, Wednesday - Saturday</p>
                        <p>(10:00 am - 7:00 pm)</p>
                        <p className="mt-2">Tuesday: Closed</p>
                        <p className="text-xs text-gray-300 mt-2">
                          Due to safety reasons, we have a separate space for kids Mundan.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Our Mission */}
            <Card>
              <CardContent className="p-8">
                <h3 className="font-display text-2xl font-semibold text-primary mb-6">
                  Our Mission
                </h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    At Ajeet Mundan & Barber Shop, we believe that a great haircut is more than just 
                    a service—it's an art form that enhances your confidence and personal style.
                  </p>
                  <p>
                    Our commitment to excellence means using traditional techniques combined with 
                    modern styling to deliver results that exceed your expectations. Every client 
                    receives personalized attention and expert advice on what styles best suit 
                    their face shape and lifestyle.
                  </p>
                  <p>
                    We take pride in serving the diverse Fremont community, understanding the unique 
                    grooming needs of our clients, and maintaining the highest standards of hygiene 
                    and professionalism.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={() => setLocation("/booking")}
                      className="bg-secondary hover:bg-yellow-500 text-dark flex-1"
                    >
                      Book Appointment
                    </Button>
                    <Button
                      onClick={() => scrollToSection("contact")}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-white flex-1"
                    >
                      Contact Us
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}