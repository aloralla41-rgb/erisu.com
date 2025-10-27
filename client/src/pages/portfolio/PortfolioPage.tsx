import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Briefcase, User, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function PortfolioPage() {
  const { t } = useLanguage();

  const portfolioTypes = [
    {
      icon: ShoppingCart,
      title: t("portfolio.types.ecommerce.title"),
      description: t("portfolio.types.ecommerce.description"),
      path: "/portfolio/ecommerce",
    },
    {
      icon: Briefcase,
      title: t("portfolio.types.business.title"),
      description: t("portfolio.types.business.description"),
      path: "/portfolio/business",
    },
    {
      icon: User,
      title: t("portfolio.types.portfolio.title"),
      description: t("portfolio.types.portfolio.description"),
      path: "/portfolio/personal",
    },
    {
      icon: Calendar,
      title: t("portfolio.types.booking.title"),
      description: t("portfolio.types.booking.description"),
      path: "/portfolio/booking",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t("portfolio.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("portfolio.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioTypes.map((type, index) => (
              <Link key={index} href={type.path}>
                <Card className="hover-elevate transition-all duration-300 hover:scale-105 cursor-pointer h-full">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <type.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{type.title}</h3>
                    <p className="text-muted-foreground">{type.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
