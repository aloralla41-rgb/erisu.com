import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function BookingPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/portfolio">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>

          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t("portfolio.types.booking.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("portfolio.types.booking.description")}
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="hover-elevate transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{t("portfolio.examples.templatereuser.name")}</span>
                  <a
                    href={`https://${t("portfolio.examples.templatereuser.url")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-muted-foreground mb-4">
                    {t("portfolio.examples.templatereuser.description")}
                  </p>
                  <a
                    href={`https://${t("portfolio.examples.templatereuser.url")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-2"
                  >
                    {t("portfolio.examples.templatereuser.url")}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    Key Features
                  </h3>
                  <div className="grid gap-2">
                    {t("portfolio.examples.templatereuser.features")
                      .split(", ")
                      .map((feature: string, index: number) => (
                        <div key={index} className="flex items-start gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Technologies Used</h3>
                  <p className="text-muted-foreground">
                    {t("portfolio.examples.templatereuser.tech")}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
