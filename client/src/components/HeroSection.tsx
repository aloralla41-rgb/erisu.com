import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@assets/generated_images/Hero_collaboration_workspace_image_79cb7770.png";

export default function HeroSection() {
  const { t } = useLanguage();
  
  return (
    <section className="relative min-h-[80vh] flex items-center py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              {t("hero.title1")}{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                {t("hero.title2")}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" asChild>
                <Button size="lg" className="gap-2 transition-transform hover:scale-105" data-testid="button-get-started">
                  {t("hero.getStarted")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about" asChild>
                <Button size="lg" variant="outline" className="transition-transform hover:scale-105" data-testid="button-learn-more">
                  {t("hero.learnMore")}
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Professional team collaboration"
                className="w-full h-auto"
                data-testid="img-hero"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-chart-2/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
