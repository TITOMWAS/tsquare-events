import { useState } from "react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const galleryItems = [
    {
      id: 1,
      image: gallery1,
      title: "Garden Wedding Elegance",
      category: "wedding",
      description: "Outdoor ceremony with natural beauty and gold accents"
    },
    {
      id: 2,
      image: gallery2,
      title: "Corporate Excellence",
      category: "corporate",
      description: "Professional staging for business events"
    },
    {
      id: 3,
      image: gallery3,
      title: "Birthday Celebration",
      category: "birthday",
      description: "Intimate birthday party with elegant touches"
    },
    // Duplicate items to show more variety
    {
      id: 4,
      image: gallery1,
      title: "Romantic Anniversary",
      category: "anniversary",
      description: "25th anniversary celebration setup"
    },
    {
      id: 5,
      image: gallery2,
      title: "Product Launch Event",
      category: "corporate",
      description: "Modern corporate event styling"
    },
    {
      id: 6,
      image: gallery3,
      title: "Baby Shower Bliss",
      category: "baby-shower",
      description: "Soft pastels for expecting parents"
    },
    {
      id: 7,
      image: gallery1,
      title: "Traditional Ruracio Setup",
      category: "ruracio",
      description: "Authentic African engagement ceremony decor."
    },
  ];

  const filters = [
    { name: "All", value: "all" },
    { name: "Weddings", value: "wedding" },
    { name: "Corporate", value: "corporate" },
    { name: "Birthdays", value: "birthday" },
    { name: "Baby Showers", value: "baby-shower" },
    { name: "Anniversaries", value: "anniversary" },
    { name: "Ruracio", value: "ruracio" },
  ];

  const filteredItems = activeFilter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Our Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of stunning event decorations and get inspired 
            for your next celebration.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              variant={activeFilter === filter.value ? "default" : "outline"}
              className={
                activeFilter === filter.value 
                  ? "bg-gradient-primary hover:shadow-elegant" 
                  : ""
              }
            >
              {filter.name}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl bg-card/80 backdrop-blur-sm border border-border hover:shadow-elegant transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-serif font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm opacity-90">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No items found for this category.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 border border-border">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Ready to Create Your Event?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let us transform your vision into reality with our expert decoration services. 
              Every event deserves to be extraordinary.
            </p>
            <Button asChild size="lg" className="bg-gradient-primary hover:shadow-elegant">
              <a href="/book">Start Planning</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;