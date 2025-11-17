import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function PersonalPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/portfolio">
            <Button variant="ghost" className="mb-8" data-testid="button-back-portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>

          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t("portfolio.types.portfolio.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("portfolio.types.portfolio.description")}
            </p>
          </div>

          <div className="max-w-3xl mx-auto text-center py-20">
            <p className="text-xl text-muted-foreground">
              {t("portfolio.empty")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
