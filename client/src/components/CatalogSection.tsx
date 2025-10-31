import { useLanguage } from "@/contexts/LanguageContext";

export default function CatalogSection() {
  const { t } = useLanguage();

  const catalogItems = [
    {
      id: 1,
      title: "Sweetmary Cupcake",
      description: "E-commerce website for handcrafted cupcakes",
      image: "/images/sweetmary-cupcake.png",
      category: "E-Commerce",
    },
    {
      id: 2,
      title: "ToruExpert",
      description: "Professional plumbing service website",
      image: "/images/toruexpert.png",
      category: "Service Business",
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
            {t("catalog.title")}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t("catalog.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {catalogItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-lg overflow-hidden border border-border bg-card hover:shadow-lg transition-all"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="text-sm text-muted-foreground font-medium">
                  {item.category}
                </div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
