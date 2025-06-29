import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "Hair Cut",
    description: "Professional precision cuts tailored to your style and personality.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    title: "Hair Color",
    description: "Transform your look with our expert hair coloring techniques.",
    image: "https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    title: "Hair Updos",
    description: "Sophisticated styling for special occasions and everyday elegance.",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    title: "Highlight Color",
    description: "Add dimension and depth with our professional highlighting services.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    title: "Hair Straightening",
    description: "Achieve smooth, sleek hair with our advanced straightening treatments.",
    image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
  {
    title: "Threading",
    description: "Precise eyebrow and facial hair removal with traditional threading techniques.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Do not forget to tell your friend how you spent your time in our Barber Shop
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div
                className="h-64 bg-cover bg-center"
                style={{ backgroundImage: `url(${service.image})` }}
              ></div>
              <CardContent className="p-6">
                <h3 className="font-display text-2xl font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
