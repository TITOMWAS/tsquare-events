import { ArrowRight, Star, Users, Calendar, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import heroImage from "@/assets/hero-image.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import slider1 from "@/assets/slider-1.png";
import slider2 from "@/assets/slider-2.png";
import slider3 from "@/assets/slider-3.png";
import slider4 from "@/assets/slider-4.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { useEffect, useRef, useState } from "react";

const Index = () => {
  const services = [
    {
      title: "Wedding Decorations",
      description: "Transform your special day with elegant décor",
      icon: "💐",
      features: ["Bridal table styling", "Floral arrangements", "Ceremonial arches"]
    },
    {
      title: "Corporate Events",
      description: "Professional setups for business functions",
      icon: "🏢",
      features: ["Conference staging", "Brand integration", "Networking areas"]
    },
    {
      title: "Birthday Parties",
      description: "Unforgettable celebrations with custom themes",
      icon: "🎂",
      features: ["Themed decorations", "Balloon arrangements", "Photo booth setups"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah & James",
      event: "Wedding - December 2023",
      text: "Tsquare Events made our wedding absolutely magical! Every detail was perfect, from the floral arrangements to the lighting. Our guests are still talking about how beautiful everything looked.",
      rating: 5
    },
    {
      name: "Corporate Solutions Ltd",
      event: "Annual Conference",
      text: "Professional, creative, and reliable. They transformed our conference venue into an impressive space that reflected our brand perfectly. Highly recommend for corporate events.",
      rating: 5
    },
    {
      name: "Grace Wanjiku",
      event: "50th Birthday Party",
      text: "The team exceeded all expectations! They captured my vision perfectly and added touches I hadn't even thought of. The attention to detail was incredible.",
      rating: 5
    }
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Events Decorated" },
    { icon: Star, number: "5.0", label: "Average Rating" },
    { icon: Calendar, number: "10", label: "Years Experience" },
    { icon: Award, number: "100%", label: "Client Satisfaction" }
  ];

  const sliderData = [
    {
      image: slider1,
      caption: "Elegant Ruracio Setup"
    },
    {
      image: slider2,
      caption: "Fabulous 40th Birthday Cake Table"
    },
    {
      image: slider3,
      caption: "Luxury Birthday Throne & Decor"
    },
    {
      image: slider4,
      caption: "Chic Silver Birthday Table Arrangement"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden w-full">
        <div className="relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <div className="relative">
              {/* Background image only behind text */}
              <img 
                src={heroImage} 
                alt="Elegant event decoration" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 rounded-2xl z-0" 
                style={{ pointerEvents: 'none' }}
              />
              <div className="relative z-10">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight">
                  Turning Life's
                  <span className="block bg-gradient-primary bg-clip-text text-transparent">
                    Moments
                  </span>
                  Into Masterpieces
                </h1>
                <p className="text-xl text-muted-foreground mt-6 mb-8 max-w-lg">
                  Creating unforgettable experiences through exceptional event decoration 
                  and styling across Kenya. Every celebration deserves to be extraordinary.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-gradient-primary hover:shadow-elegant text-lg px-8">
                    <Link to="/book">
                      Book Your Event
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg px-8">
                    <Link to="/gallery">View Our Work</Link>
                  </Button>
                </div>
              </div>
            </div>
            {/* Carousel Images with Autoplay and Captions */}
            <CarouselWithAutoplay slides={sliderData} />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-primary" size={28} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              What We Do
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From intimate gatherings to grand celebrations, we specialize in creating 
              beautiful, memorable experiences that reflect your unique style.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-card/80 backdrop-blur-sm border-border hover:shadow-soft transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                        <Star className="text-primary" size={12} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Link to="/services">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-gradient-primary hover:shadow-elegant">
              <Link to="/services">
                View All Services
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Don't just take our word for it - hear from our happy clients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/80 backdrop-blur-sm border-border">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-primary fill-current" size={20} />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-primary">
                      {testimonial.event}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-elegant rounded-3xl p-12 text-primary-foreground">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Plan Your Dream Event?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's bring your vision to life with our expert decoration services. 
              Contact us today for a free consultation and quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8">
                <Link to="/book">Book Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-foreground">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

function CarouselWithAutoplay({ slides }: { slides: { image: string; caption: string }[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const emblaApiRef = useRef<any>(null);

  useEffect(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % slides.length);
      emblaApiRef.current?.scrollNext();
    }, 3000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [slides.length]);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <Carousel
        opts={{ loop: true, startIndex: selectedIndex }}
        setApi={(api) => (emblaApiRef.current = api)}
      >
        <CarouselContent>
          {slides.map((slide, idx) => (
            <CarouselItem key={idx}>
              <div className="flex flex-col items-center">
                <img
                  src={slide.image}
                  alt={`Slide ${idx + 1}`}
                  className="rounded-2xl shadow-soft w-full h-[400px] object-cover"
                />
                <div className="mt-4 text-center text-lg font-serif text-foreground bg-card/80 rounded-md px-4 py-2">
                  {slide.caption}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
