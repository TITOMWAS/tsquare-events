import { useState } from "react";
import { Calendar, Users, DollarSign, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";

const BookNow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Event Details
    eventType: "",
    eventDate: "",
    eventTime: "",
    venue: "",
    guestCount: "",
    
    // Step 2: Services
    services: [] as string[],
    theme: "",
    colorScheme: "",
    specialRequests: "",
    
    // Step 3: Contact & Budget
    name: "",
    email: "",
    phone: "",
    budget: "",
    additionalInfo: "",
    
    // Step 4: Confirmation
    terms: false
  });
  
  const { toast } = useToast();

  const steps = [
    { number: 1, title: "Event Details", icon: Calendar },
    { number: 2, title: "Services", icon: CheckCircle },
    { number: 3, title: "Contact Info", icon: Users },
    { number: 4, title: "Confirmation", icon: DollarSign }
  ];

  const serviceOptions = [
    "Full Event Decoration",
    "Floral Arrangements",
    "Lighting Design",
    "Table Settings",
    "Backdrop & Staging",
    "Chair Covers & Sashes",
    "Centerpieces",
    "Photography Setup",
    "Additional Decor Items"
  ];

  const budgetRanges = [
    "Under KSh 50,000",
    "KSh 50,000 - 100,000",
    "KSh 100,000 - 200,000",
    "KSh 200,000 - 500,000",
    "Above KSh 500,000"
  ];

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Booking Request Submitted!",
      description: "Thank you for choosing Tsquare Events & Decor. We'll contact you within 24 hours to discuss your event details.",
    });
    
    // Generate WhatsApp message
    const message = `Hello! I'd like to book Tsquare Events & Decor for my ${formData.eventType} on ${formData.eventDate}. Event details: ${formData.guestCount} guests, ${formData.services.join(", ")}. My budget is ${formData.budget}. Please contact me at ${formData.phone}.`;
    const whatsappUrl = `https://wa.me/254710197731?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.eventType && formData.eventDate && formData.guestCount;
      case 2:
        return formData.services.length > 0;
      case 3:
        return formData.name && formData.email && formData.phone && formData.budget;
      case 4:
        return formData.terms;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Book Your Event
          </h1>
          <p className="text-xl text-muted-foreground">
            Let's create something beautiful together. Follow these simple steps to get started.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4 overflow-x-auto pb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                  currentStep >= step.number 
                    ? "bg-primary border-primary text-primary-foreground" 
                    : "border-muted text-muted-foreground"
                }`}>
                  <step.icon size={20} />
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.number ? "text-primary" : "text-muted-foreground"
                  }`}>
                    Step {step.number}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="mx-4 text-muted-foreground" size={16} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">
              Step {currentStep}: {steps[currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Event Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="eventType">Event Type *</Label>
                    <Select value={formData.eventType} onValueChange={(value) => setFormData({...formData, eventType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wedding">Wedding</SelectItem>
                        <SelectItem value="birthday">Birthday Party</SelectItem>
                        <SelectItem value="corporate">Corporate Event</SelectItem>
                        <SelectItem value="anniversary">Anniversary</SelectItem>
                        <SelectItem value="baby-shower">Baby Shower</SelectItem>
                        <SelectItem value="graduation">Graduation</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDate">Event Date *</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({...formData, eventDate: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="eventTime">Event Time</Label>
                    <Input
                      id="eventTime"
                      type="time"
                      value={formData.eventTime}
                      onChange={(e) => setFormData({...formData, eventTime: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guestCount">Expected Guest Count *</Label>
                    <Select value={formData.guestCount} onValueChange={(value) => setFormData({...formData, guestCount: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select guest count" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-25">1-25 guests</SelectItem>
                        <SelectItem value="26-50">26-50 guests</SelectItem>
                        <SelectItem value="51-100">51-100 guests</SelectItem>
                        <SelectItem value="101-200">101-200 guests</SelectItem>
                        <SelectItem value="201-500">201-500 guests</SelectItem>
                        <SelectItem value="500+">500+ guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="venue">Venue/Location</Label>
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => setFormData({...formData, venue: e.target.value})}
                    placeholder="e.g., Nairobi Serena Hotel, Private residence, etc."
                  />
                </div>
              </div>
            )}

            {/* Step 2: Services */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label>Services Needed *</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {serviceOptions.map((service) => (
                      <div key={service} className="flex items-center space-x-2">
                        <Checkbox
                          id={service}
                          checked={formData.services.includes(service)}
                          onCheckedChange={() => handleServiceToggle(service)}
                        />
                        <Label htmlFor={service} className="text-sm cursor-pointer">
                          {service}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="theme">Preferred Theme</Label>
                    <Input
                      id="theme"
                      value={formData.theme}
                      onChange={(e) => setFormData({...formData, theme: e.target.value})}
                      placeholder="e.g., Rustic, Modern, Vintage, Garden Party"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="colorScheme">Color Scheme</Label>
                    <Input
                      id="colorScheme"
                      value={formData.colorScheme}
                      onChange={(e) => setFormData({...formData, colorScheme: e.target.value})}
                      placeholder="e.g., Gold & White, Navy & Rose Gold"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="specialRequests">Special Requests</Label>
                  <Textarea
                    id="specialRequests"
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({...formData, specialRequests: e.target.value})}
                    placeholder="Any specific requirements, special decorations, or unique ideas..."
                    rows={4}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Contact & Budget */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range *</Label>
                    <Select value={formData.budget} onValueChange={(value) => setFormData({...formData, budget: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        {budgetRanges.map((range) => (
                          <SelectItem key={range} value={range}>{range}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="additionalInfo">Additional Information</Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({...formData, additionalInfo: e.target.value})}
                    placeholder="Anything else you'd like us to know about your event..."
                    rows={4}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="bg-muted/50 rounded-lg p-6">
                  <h3 className="text-lg font-serif font-semibold mb-4">Event Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><strong>Event:</strong> {formData.eventType}</p>
                      <p><strong>Date:</strong> {formData.eventDate}</p>
                      <p><strong>Guests:</strong> {formData.guestCount}</p>
                      <p><strong>Budget:</strong> {formData.budget}</p>
                    </div>
                    <div>
                      <p><strong>Contact:</strong> {formData.name}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Phone:</strong> {formData.phone}</p>
                      <p><strong>Services:</strong> {formData.services.length} selected</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.terms}
                    onCheckedChange={(checked) => setFormData({...formData, terms: checked as boolean})}
                  />
                  <Label htmlFor="terms" className="text-sm cursor-pointer">
                    I agree to the terms and conditions and authorize Tsquare Events & Decor to contact me regarding this booking request. I understand that this is a quote request and not a confirmed booking.
                  </Label>
                </div>
                
                <div className="bg-accent/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>Next Steps:</strong> After submitting this form, our team will review your requirements and contact you within 24 hours with a detailed quote and availability confirmation. We'll also send you a WhatsApp message for quick communication.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-border">
              <Button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                variant="outline"
              >
                <ArrowLeft className="mr-2" size={16} />
                Previous
              </Button>
              
              {currentStep < 4 ? (
                <Button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="bg-gradient-primary hover:shadow-elegant"
                >
                  Next
                  <ArrowRight className="ml-2" size={16} />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!isStepValid()}
                  className="bg-gradient-primary hover:shadow-elegant"
                >
                  Submit Booking Request
                  <CheckCircle className="ml-2" size={16} />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookNow;