import { Heart, Award, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";

const About = () => {
  const stats = [
    { icon: Heart, number: "500+", label: "Events Decorated" },
    { icon: Award, number: "10", label: "Years Experience" },
    { icon: Users, number: "1000+", label: "Happy Clients" },
    { icon: Clock, number: "24/7", label: "Event Support" }
  ];

  const team = [
    {
      name: "Sarah Wanjiku",
      role: "Founder & Creative Director",
      description: "With over 10 years in event design, Sarah brings artistic vision and meticulous planning to every project."
    },
    {
      name: "James Mwangi",
      role: "Senior Decorator",
      description: "James specializes in large-scale installations and has a keen eye for transforming spaces into magical venues."
    },
    {
      name: "Grace Akinyi",
      role: "Floral Designer",
      description: "Grace creates stunning floral arrangements that perfectly complement our decoration themes."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            About Tsquare Events & Decor
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are passionate about turning life's most precious moments into unforgettable 
            masterpieces through exceptional event decoration and styling.
          </p>
        </div>

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2019 in the heart of Nairobi, Tsquare Events & Decor began with a simple 
                vision: to make every celebration extraordinary. What started as a small passion project 
                has grown into one of Kenya's most trusted event decoration companies.
              </p>
              <p>
                We believe that every event tells a story, and our role is to create the perfect 
                setting for that story to unfold. From intimate family gatherings to grand corporate 
                functions, we approach each project with creativity, professionalism, and attention 
                to detail.
              </p>
              <p>
                Our team of talented designers and decorators work closely with clients to understand 
                their vision and bring it to life, ensuring that every element contributes to an 
                unforgettable experience.
              </p>
            </div>
          </div>
          
          <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 border border-border">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-6">
              Our Mission
            </h3>
            <p className="text-muted-foreground mb-6">
              To transform ordinary spaces into extraordinary experiences through innovative design, 
              meticulous execution, and exceptional service that exceeds our clients' expectations.
            </p>
            
            <h3 className="text-2xl font-serif font-bold text-foreground mb-6">
              Our Values
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Heart className="text-primary mt-1 flex-shrink-0" size={16} />
                <span><strong>Passion:</strong> We love what we do and it shows in every detail</span>
              </li>
              <li className="flex items-start gap-2">
                <Award className="text-primary mt-1 flex-shrink-0" size={16} />
                <span><strong>Excellence:</strong> We strive for perfection in every project</span>
              </li>
              <li className="flex items-start gap-2">
                <Users className="text-primary mt-1 flex-shrink-0" size={16} />
                <span><strong>Collaboration:</strong> We work closely with clients as partners</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card/80 backdrop-blur-sm border-border text-center p-6">
              <CardContent className="p-0">
                <stat.icon className="text-primary mx-auto mb-4" size={32} />
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="bg-card/80 backdrop-blur-sm border-border text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="text-primary-foreground" size={32} />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 border border-border">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Let's Create Something Beautiful Together
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Ready to transform your event into an unforgettable experience? 
              We're here to bring your vision to life with our expertise and creativity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-elegant">
                <Link to="/book">Start Your Project</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;