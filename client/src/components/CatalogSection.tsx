import { useLanguage } from "@/contexts/LanguageContext";

export default function CatalogSection() {
  const { t } = useLanguage();
  
  return (
    <section className="py-20 px-6 lg:px-8 min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-6 max-w-2xl mx-auto">
        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">{t("catalog.title")}</h2>
        <div className="space-y-3">
          <p className="text-6xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            {t("catalog.comingSoon")}
          </p>
          <p className="text-xl text-muted-foreground font-medium">
            {t("catalog.subtitle")}
          </p>
          <p className="text-muted-foreground">
            {t("catalog.description")}
          </p>
        </div>
      </div>
    </section>
  );
}
