import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Zap, Shield, TrendingUp, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Strategic Consulting",
    description: "Expert guidance to align your business strategy with market opportunities and drive sustainable growth.",
  },
  {
    icon: Users,
    title: "Team Training",
    description: "Comprehensive training programs designed to upskill your workforce and maximize productivity.",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "End-to-end digital solutions to modernize your operations and enhance customer experiences.",
  },
  {
    icon: Shield,
    title: "Risk Management",
    description: "Proactive strategies to identify, assess, and mitigate business risks effectively.",
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description: "Data-driven insights and solutions to optimize processes and boost operational efficiency.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Advisory",
    description: "Creative problem-solving and innovation frameworks to keep you ahead of the competition.",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight" data-testid="text-services-heading">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-300 hover:scale-105"
              data-testid={`card-service-${index}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
