import { Card, CardContent } from "@/components/ui/card";
import { Zap, Users, Globe, RefreshCw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ServicesSection() {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Users,
      title: t("services.consulting.title"),
      description: t("services.consulting.description"),
    },
    {
      icon: Zap,
      title: t("services.digital.title"),
      description: t("services.digital.description"),
    },
    {
      icon: Globe,
      title: t("services.website.title"),
      description: t("services.website.description"),
    },
    {
      icon: RefreshCw,
      title: t("services.modernization.title"),
      description: t("services.modernization.description"),
    },
  ];
  
  return (
    <section className="py-20 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight" data-testid="text-services-heading">
            {t("services.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
