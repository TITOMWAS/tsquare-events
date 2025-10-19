import { CheckCircle, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";

const Services = () => {
  const services = [
    {
      title: "Wedding Decorations",
      description: "Transform your special day with our elegant wedding décor",
      features: [
        "Bridal table styling",
        "Ceremonial arches & backdrops",
        "Floral arrangements",
        "Lighting design",
        "Chair covers & sashes",
        "Centerpieces"
      ],
      price: "From KSh 50,000"
    },
    {
      title: "Corporate Events",
      description: "Professional setups for your business functions",
      features: [
        "Conference staging",
        "Brand integration",
        "Audio-visual setup",
        "Networking areas",
        "Registration desks",
        "Award ceremony staging"
      ],
      price: "From KSh 75,000"
    },
    {
      title: "Birthday Parties",
      description: "Make birthdays unforgettable with custom themes",
      features: [
        "Themed decorations",
        "Balloon arrangements",
        "Photo booth setups",
        "Cake table styling",
        "Party favors",
        "Entertainment areas"
      ],
      price: "From KSh 25,000"
    },
    {
      title: "Baby Showers",
      description: "Celebrate new beginnings with elegant baby shower décor",
      features: [
        "Gender reveal setups",
        "Pastel color schemes",
        "Diaper cake displays",
        "Gift table arrangements",
        "Photo memory walls",
        "Sweet treat stations"
      ],
      price: "From KSh 30,000"
    },
    {
      title: "Graduations",
      description: "Honor achievements with sophisticated graduation setups",
      features: [
        "Academic color themes",
        "Photo backdrop walls",
        "Achievement displays",
        "Memory lane setups",
        "Congratulations banners",
        "Reception styling"
      ],
      price: "From KSh 35,000"
    },
    {
      title: "Anniversary Celebrations",
      description: "Romantic and elegant setups for milestone celebrations",
      features: [
        "Romantic lighting",
        "Memory photo displays",
        "Elegant table settings",
        "Floral archways",
        "Custom backdrops",
        "Toast stations"
      ],
      price: "From KSh 40,000"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we bring your vision to life with 
            exceptional attention to detail and creative flair.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-card/80 backdrop-blur-sm border-border hover:shadow-soft transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="text-primary" size={20} />
                  <CardTitle className="text-xl font-serif">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="text-primary flex-shrink-0" size={16} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4">
                  <Button asChild className="w-full bg-gradient-primary hover:shadow-elegant">
                    <Link to="/book">Get Quote</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 border border-border">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Need Something Custom?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Every event is unique, and we love creating bespoke decorations that perfectly 
              match your vision and style. Let's discuss your ideas!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-elegant">
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;