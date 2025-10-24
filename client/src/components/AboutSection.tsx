import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();

  const values = [
    {
      title: t("about.value1Title"),
      description: t("about.value1Desc"),
    },
    {
      title: t("about.value2Title"),
      description: t("about.value2Desc"),
    },
    {
      title: t("about.value3Title"),
      description: t("about.value3Desc"),
    },
    {
      title: t("about.value4Title"),
      description: t("about.value4Desc"),
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight" data-testid="text-about-heading">
            {t("about.title")}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t("about.subtitle")}
          </p>
        </div>

        <div className="space-y-8 mb-16">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("about.paragraph1")}
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("about.paragraph2")}
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("about.paragraph3")}
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("about.paragraph4")}
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">{t("about.whyChooseTitle")}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow"
                data-testid={`value-${index}`}
              >
                <h4 className="text-xl font-semibold mb-3 text-primary">{value.title}</h4>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center p-8 rounded-lg bg-primary/5 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">{t("about.ctaTitle")}</h3>
          <p className="text-lg text-muted-foreground mb-6">
            {t("about.ctaText")}
          </p>
        </div>
      </div>
    </section>
  );
}
