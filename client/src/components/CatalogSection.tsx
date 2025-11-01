import { useLanguage } from "@/contexts/LanguageContext";

export default function CatalogSection() {
  const { t, language } = useLanguage();

  const catalogItems = [
    {
      id: 1,
      title: "Sweetmary Cupcake",
      description:
        language === "et"
          ? "Veebileht kuppkookide müümiseks"
          : "Website for selling cupcakes",
      image: "/images/sweetmary-cupcake.png",
      category: language === "et" ? "E-pood" : "Online Shop",
      tags: ["React", "E-Commerce", "Stripe"],
    },
    {
      id: 2,
      title: "ToruExpert",
      description:
        language === "et"
          ? "Veebileht torumeistrite teenustele"
          : "Website for plumbing services",
      image: "/images/toruexpert.png",
      category: language === "et" ? "Teenused" : "Services",
      tags: ["Next.js", "SEO", "Booking"],
    },
    {
      id: 3,
      title: "Example Restaurant",
      description:
        language === "et"
          ? "Veebileht restoranile broneerimisvõimalusega"
          : "Restaurant website with reservations",
      image: "/images/restaurant.png",
      category: language === "et" ? "Restoran" : "Restaurant",
      tags: ["Next.js", "Reservations", "Menu"],
    },
    {
      id: 4,
      title: "Barbershop",
      description:
        language === "et"
          ? "Veebileht juuksurile broneerimissüsteemiga"
          : "Barber website with booking system",
      image: "/images/barbershop.png",
      category: language === "et" ? "Teenused" : "Services",
      tags: ["React", "Booking", "Gallery"],
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider">
            {language === "et" ? "Meie tööd" : "Our Work"}
          </span>
          <h2 className="text-5xl lg:text-6xl font-bold tracking-tight">
            {language === "et" ? "Tehtud projektid" : "Our Projects"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "et"
              ? "Vaata, milliseid veebilehti oleme teinud"
              : "Check out the websites we've built"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {catalogItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-3xl overflow-hidden border-2 border-border bg-card hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="p-8 space-y-5">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  {item.category}
                </span>

                <h3 className="text-3xl font-bold group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-muted-foreground text-base leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-lg bg-muted/80 text-foreground text-sm font-medium hover:bg-muted transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
