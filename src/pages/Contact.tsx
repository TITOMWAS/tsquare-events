import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+254 710 197 731"],
      action: "tel:+254710197731"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@tsquareevents.co.ke", "bookings@tsquareevents.co.ke"],
      action: "mailto:info@tsquareevents.co.ke"
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["Nairobi, Kenya", "Serving all major cities"],
      action: null
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 8AM - 6PM", "Sat: 9AM - 4PM", "Sun: Emergency only"],
      action: null
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to plan your dream event? Get in touch with us and let's discuss 
            how we can make your celebration extraordinary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventType">Event Type</Label>
                    <Input
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      placeholder="Wedding, Birthday, Corporate..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your event vision, preferred dates, guest count, and any specific requirements..."
                    rows={6}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-primary hover:shadow-elegant"
                  size="lg"
                >
                  <Send className="mr-2" size={18} />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
              Get in Touch
            </h2>
            
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card/80 backdrop-blur-sm border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <info.icon className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground">
                            {info.action && idx === 0 ? (
                              <a 
                                href={info.action}
                                className="hover:text-primary transition-colors"
                              >
                                {detail}
                              </a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick Contact Buttons */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-semibold text-foreground">
                Quick Contact
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg"
                  className="justify-start"
                >
                  <a href="https://wa.me/254710197731?text=Hello, I'm interested in your event decoration services">
                    <Phone className="mr-3" size={20} />
                    WhatsApp Us
                  </a>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg"
                  className="justify-start"
                >
                  <a href="tel:+254710197731">
                    <Phone className="mr-3" size={20} />
                    Call Now
                  </a>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg"
                  className="justify-start"
                >
                  <a href="mailto:info@tsquareevents.co.ke">
                    <Mail className="mr-3" size={20} />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">
                  How far in advance should I book?
                </h3>
                <p className="text-muted-foreground">
                  You can book with us any time! While we recommend booking at least 4-6 weeks 
                  in advance for optimal planning, we can accommodate last-minute requests and 
                  shorter timelines based on availability.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">
                  Do you provide setup and teardown?
                </h3>
                <p className="text-muted-foreground">
                  Yes! Our full-service packages include complete setup before your event 
                  and teardown afterward, so you can focus on enjoying your celebration.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">
                  Can you work with my budget?
                </h3>
                <p className="text-muted-foreground">
                  Absolutely! We offer flexible packages and can customize our services 
                  to fit various budgets while maintaining our quality standards.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">
                  Do you travel outside Nairobi?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we serve clients throughout Kenya. Travel fees may apply 
                  for locations outside our standard service area.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;