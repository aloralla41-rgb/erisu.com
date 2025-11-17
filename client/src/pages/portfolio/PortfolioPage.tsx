import { useLanguage } from "@/contexts/LanguageContext";

export default function PortfolioPage() {
  const { t, language } = useLanguage();

  const catalogItems = [
    {
      id: 1,
      title: language === "et" ? "Kuppkoogipood" : "Cupcake Shop",
      description:
        language === "et"
          ? "Näidis e-poe veebilehest koos ostukorviga"
          : "Example online shop with shopping cart",
      image: "/images/sweetmary-cupcake.png",
      category: language === "et" ? "E-pood" : "Online Shop",
      tags: ["React", "E-Commerce", "Stripe"],
    },
    {
      id: 2,
      title: language === "et" ? "Toruteenus" : "Plumbing Service",
      description:
        language === "et"
          ? "Näidis teenuse veebilehest broneerimisvõimalusega"
          : "Example service website with booking",
      image: "/images/toruexpert.png",
      category: language === "et" ? "Teenused" : "Services",
      tags: ["Next.js", "SEO", "Booking"],
    },
    {
      id: 3,
      title: language === "et" ? "Restoran" : "Restaurant",
      description:
        language === "et"
          ? "Näidis restorani veebilehest menüü ja broneerimisvõimalusega"
          : "Example restaurant site with menu and reservations",
      image: "/images/restaurant.png",
      category: language === "et" ? "Restoran" : "Restaurant",
      tags: ["Next.js", "Reservations", "Menu"],
    },
    {
      id: 4,
      title: language === "et" ? "Juuksur" : "Barbershop",
      description:
        language === "et"
          ? "Näidis juuksuri veebilehest broneerimissüsteemiga"
          : "Example barber site with booking system",
      image: "/images/barbershop.png",
      category: language === "et" ? "Teenused" : "Services",
      tags: ["React", "Booking", "Gallery"],
    },
    {
      id: 5,
      title: language === "et" ? "Jõusaal" : "Gym",
      description:
        language === "et"
          ? "Näidis jõusaali veebilehest liikmeks astumisega"
          : "Example gym site with membership plans",
      image: "/images/gym.png",
      category: language === "et" ? "Fitness" : "Fitness",
      tags: ["React", "Membership", "Classes"],
    },
    {
      id: 6,
      title: language === "et" ? "Kinnisvaramaakler" : "Real Estate",
      description:
        language === "et"
          ? "Näidis kinnisvaramaakler veebilehest kinnistute otsimisega"
          : "Example real estate site with property search",
      image: "/images/realestate.png",
      category: language === "et" ? "Kinnisvara" : "Real Estate",
      tags: ["Next.js", "Search", "Listings"],
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider">
            {language === "et" ? "Näited" : "Examples"}
          </span>
          <h2 className="text-5xl lg:text-6xl font-bold tracking-tight">
            {language === "et" ? "Mida me saame teha?" : "What Can We Build?"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "et"
              ? "Vaata näiteid, milliseid veebilehti me sulle teeme"
              : "Check out examples of websites we can create for you"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {catalogItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-3xl overflow-hidden border-2 border-border bg-card hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              data-testid={`portfolio-item-${item.id}`}
            >
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-muted to-muted/50 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold">
                  {language === "et" ? "Näidis" : "Example"}
                </div>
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
