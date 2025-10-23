import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import catalogImage1 from "@assets/generated_images/Service_consultation_catalog_image_9902d8eb.png";
import catalogImage2 from "@assets/generated_images/Training_service_catalog_image_cbb5ce9f.png";
import catalogImage3 from "@assets/generated_images/Digital_solutions_catalog_image_b095c674.png";

const catalogItems = [
  {
    image: catalogImage1,
    title: "Business Consulting",
    description: "Strategic planning and execution support to accelerate your growth trajectory.",
    category: "Consulting",
  },
  {
    image: catalogImage2,
    title: "Professional Training",
    description: "Customized training programs that empower your team with industry-leading skills.",
    category: "Training",
  },
  {
    image: catalogImage3,
    title: "Digital Solutions",
    description: "Comprehensive technology solutions designed to streamline your operations.",
    category: "Technology",
  },
];

export default function CatalogSection() {
  return (
    <section className="py-20 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight" data-testid="text-catalog-heading">
            Our Catalog
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our range of professional services and solutions
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {catalogItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate transition-all duration-300 hover:scale-105"
              data-testid={`card-catalog-${index}`}
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  data-testid={`img-catalog-${index}`}
                />
              </div>
              <CardContent className="p-6 space-y-3">
                <div className="text-xs font-medium text-primary uppercase tracking-wide">
                  {item.category}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="ghost" className="gap-2 p-0 transition-transform hover:scale-105" data-testid={`button-learn-more-${index}`}>
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
