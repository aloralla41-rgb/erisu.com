import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "et";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "et" : "en"));
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === "object") {
        value = value[k];
      } else {
        return key;
      }
    }

    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

const translations = {
  en: {
    nav: {
      service: "Service",
      about: "About",
      portfolio: "Portfolio",
      catalog: "Catalog",
      contact: "Get In Touch",
    },
    hero: {
      title1: "Transform your website with",
      title2: "Expert Solutions",
      subtitle:
        "Erisu is made especially for you whenever and wherever. We are here to help you to get the best solution for your business.",
      getStarted: "Get Started",
      learnMore: "Learn More",
    },
    services: {
      title: "Our Services",
      subtitle: "Comprehensive solutions tailored to your needs",
      consulting: {
        title: "Consulting",
        description:
          "We can teach you how to set it up by guiding you through everything, we can arrange and help you out by good affordable prices",
      },
      digital: {
        title: "Digital Solutions",
        description:
          "When we do the job, your clients get a good emotion by just opening your website - beautiful, functional, and memorable",
      },
      website: {
        title: "Website Building",
        description: "Custom websites designed and built for your business",
      },
      modernization: {
        title: "Website Modernization",
        description:
          "Transform your outdated website into a modern, fast, and user-friendly experience that drives results",
      },
    },
    catalog: {
      title: "Our Catalog",
      comingSoon: "Coming Soon",
      subtitle: "We're preparing something special for you",
      description:
        "Our service catalog is currently being developed. Check back soon to discover all the amazing solutions we have in store for your business.",
    },
    contact: {
      title: "Get In Touch",
      subtitle:
        "Ready to transform your business? Let's discuss how we can help.",
      form: {
        name: "Name",
        namePlaceholder: "John Doe",
        email: "Email",
        emailPlaceholder: "john@example.com",
        service: "Service",
        serviceSelect: "Select a service",
        message: "Message",
        messagePlaceholder: "Tell us about your needs...",
        optionalInfo: "Optional Information",
        hide: "Hide",
        company: "Company Name",
        companyLabel: "Company / Organization",
        companyPlaceholder: "Your company name",
        phone: "Phone Number",
        phoneLabel: "Phone Number",
        phonePlaceholder: "+1 (555) 123-4567",
        serviceLabel: "Service Interested In",
        submit: "Send Message",
        sending: "Sending...",
        successTitle: "Message Sent!",
        successMessage:
          "Thank you for reaching out. We'll get back to you soon.",
        privacyText: "I agree to the",
        privacyLink: "Privacy Policy",
        privacyConsent: "and consent to being contacted",
        securityNote:
          "All of your information is secured and not publicly available to anyone other than us.",
        validationError: "Validation Error",
        validationMessage: "Please check the form for errors.",
        failedTitle: "Failed to Send Message",
        failedMessage:
          "Please try again later or email us directly at info@erisu.eu",
        errors: {
          nameRequired: "Name is required",
          emailRequired: "Email is required",
          emailInvalid: "Invalid email format",
          messageRequired: "Message is required",
          privacyRequired: "You must accept the privacy policy",
        },
      },
      services: {
        consulting: "Business Consulting",
        digital: "Digital Solutions",
        website: "Website Building",
        modernization: "Website Modernization",
        other: "Other Services",
      },
      info: {
        title: "Contact Information",
        description:
          "Multiple ways to reach us. Choose what works best for you.",
        responseTitle: "Quick Response Guaranteed",
        responseText:
          "We value your time. Expect a response within 24 hours on business days. Urgent matters? Call us directly.",
        email: "Email",
        location: "Location",
        locationText: "Based in Estonia, Available Globally",
        hours: "Business Hours",
        hoursText: "Monday - Friday: 4:00 PM - 11:30 PM EET",
      },
      success: "Message sent successfully! We'll get back to you soon.",
      error: "Failed to send message. Please try again.",
    },
    about: {
      title: "About Erisu",
      subtitle:
        "Welcome to Erisu - we're just getting started, and we'd love for you to be part of our journey.",
      paragraph1:
        "This is our first website, and we're excited to introduce ourselves. Erisu is a new business founded in Estonia, dedicated to providing consulting and digital services to help businesses succeed.",
      paragraph2:
        "While we're just starting out and don't have a long client list yet, what we do have is passion, dedication, and a genuine commitment to delivering exceptional service. We understand that choosing a new company can be uncertain, but we're here to prove ourselves through quality work and honest communication.",
      paragraph3:
        "We believe in building authentic relationships with our clients from day one. As a startup ourselves, we understand the challenges businesses face, and we're eager to apply our skills and fresh perspective to help you overcome them.",
      paragraph4:
        "Every great company started somewhere, and this is our beginning. We're looking for clients who are willing to grow with us, and in return, we promise to give you our absolute best effort, competitive pricing, and personalized attention that larger, established firms often can't provide.",
      whyChooseTitle: "Why Choose Us?",
      value1Title: "Fresh Perspective",
      value1Desc:
        "We bring innovative ideas and modern approaches to solving business challenges.",
      value2Title: "Dedicated Support",
      value2Desc:
        "As a new company, every client matters to us and receives our full attention.",
      value3Title: "Competitive Pricing",
      value3Desc:
        "We offer quality services at accessible prices as we build our portfolio.",
      value4Title: "Growth Together",
      value4Desc:
        "We're building our business alongside yours, committed to mutual success.",
      ctaTitle: "Ready to Be Our First Success Story?",
      ctaText:
        "We're eager to take on new projects and prove what we can do. Let's start a conversation about how we can help your business succeed.",
    },
    portfolio: {
      title: "Our Portfolio",
      subtitle: "Examples of websites we create",
      types: {
        ecommerce: {
          title: "E-Commerce Websites",
          description: "Online stores and shopping platforms",
        },
        business: {
          title: "Business Websites",
          description: "Corporate and professional websites",
        },
        portfolio: {
          title: "Portfolio Websites",
          description: "Personal and creative portfolios",
        },
        booking: {
          title: "Booking Sites",
          description: "Reservation and appointment booking platforms",
        },
      },
      empty:
        "Portfolio examples coming soon! This is where we'll showcase our completed projects.",
      examples: {
        erisu: {
          name: "Erisu",
          url: "erisu.eu",
          description:
            "Our own business services website - a modern, bilingual platform showcasing consulting and digital solutions.",
          features:
            "Bilingual (Estonian/English), Contact form with email integration, Responsive design, Service catalog",
          tech: "React, TypeScript, Tailwind CSS, Express.js, PostgreSQL",
        },
        templatereuser: {
          name: "Service Business Booking Template",
          url: "https://example-website-booking.replit.app",
          linkText: "Booking site sample",
          description:
            "A comprehensive, production-ready booking template designed for service businesses. Features complete customer booking flows, portfolio showcases, admin dashboards, and a professional design system.",
          features:
            "Multi-step booking system, Service portfolio showcase, Customer dashboard, Admin management panel, Calendar & time slot selection, Real-time availability, Responsive design system, Complete UI component library",
          tech: "React, TypeScript, Tailwind CSS, Poppins/Inter Fonts, Modular Architecture",
        },
      },
    },
    footer: {
      description:
        "Transforming businesses through expert consulting and digital solutions.",
      company: "Company",
      legal: "Legal",
      links: {
        aboutUs: "About Us",
        services: "Our Services",
        portfolio: "Portfolio",
        catalog: "Catalog",
        contact: "Contact",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
      },
      copyright: "Erisu. All rights reserved.",
    },
  },
  et: {
    nav: {
      service: "Teenus",
      about: "Meist",
      portfolio: "Portfoolio",
      catalog: "Kataloog",
      contact: "Võta Ühendust",
    },
    hero: {
      title1: "Muuda oma veebileht",
      title2: "Professionaalseks",
      subtitle:
        "Erisu on loodud just sinu jaoks, kus iganes ja millal iganes. Aitame sul leida parima lahenduse sinu äri jaoks.",
      getStarted: "Alusta Kohe",
      learnMore: "Loe Lähemalt",
    },
    services: {
      title: "Meie Teenused",
      subtitle: "Parimad lahendused sinu vajadustele",
      consulting: {
        title: "Konsultatsioon",
        description:
          "Õpetame ja juhendame sind läbi kogu seadistamise protsessi, pakkudes abi taskukohase hinnaga",
      },
      digital: {
        title: "Digiteenused",
        description:
          "Kui me töö ära teeme, siis sinu kliendid saavad head emotsiooni juba veebilehe avamisel - ilus, funktsionaalne ja meeldejääv",
      },
      website: {
        title: "Veebilehe Loomine",
        description: "Kohandatud veebilehed sinu äri jaoks",
      },
      modernization: {
        title: "Veebilehe Uuendamine",
        description:
          "Muudame vana veebilehe kaasaegseks, kiireks ja kasutajasõbralikuks",
      },
    },
    catalog: {
      title: "Meie Kataloog",
      comingSoon: "Varsti tulekul",
      subtitle: "Valmistame ette midagi erilist",
      description:
        "Meie teenuste kataloog on hetkel väljatöötamisel. Külasta meid varsti, et avastada kõik suurepärased lahendused, mida pakume sinu äri jaoks.",
    },
    contact: {
      title: "Võta Ühendust",
      subtitle: "Valmis oma äri muutma? Arutame, kuidas saame sind aidata.",
      form: {
        name: "Nimi",
        namePlaceholder: "Jaan Tamm",
        email: "E-post",
        emailPlaceholder: "jaan@naide.ee",
        service: "Teenus",
        serviceSelect: "Vali teenus",
        message: "Sõnum",
        messagePlaceholder: "Kirjelda oma vajadusi...",
        optionalInfo: "Lisainfo",
        hide: "Peida",
        company: "Ettevõtte Nimi",
        companyLabel: "Ettevõte / Organisatsioon",
        companyPlaceholder: "Sinu ettevõtte nimi",
        phone: "Telefoninumber",
        phoneLabel: "Telefoninumber",
        phonePlaceholder: "+372 5xxx xxxx",
        serviceLabel: "Huvipakkuv Teenus",
        submit: "Saada Sõnum",
        sending: "Saadan...",
        successTitle: "Sõnum Saadetud!",
        successMessage: "Täname pöördumise eest. Võtame sinuga peagi ühendust.",
        privacyText: "Nõustun",
        privacyLink: "privaatsuspoliitikaga",
        privacyConsent: "ja luban ühendust võtta",
        securityNote:
          "Kogu sinu informatsioon on turvatud ja pole avalikult kättesaadav kellelegi peale meie.",
        validationError: "Valideerimise Viga",
        validationMessage: "Palun kontrolli vormi vigu.",
        failedTitle: "Sõnumi Saatmine Ebaõnnestus",
        failedMessage:
          "Palun proovi hiljem uuesti või kirjuta meile otse aadressil info@erisu.eu",
        errors: {
          nameRequired: "Nimi on kohustuslik",
          emailRequired: "E-post on kohustuslik",
          emailInvalid: "Vigane e-posti formaat",
          messageRequired: "Sõnum on kohustuslik",
          privacyRequired: "Pead nõustuma privaatsuspoliitikaga",
        },
      },
      services: {
        consulting: "Konsultatsioon",
        digital: "Digiteenused",
        website: "Veebilehe Loomine",
        modernization: "Veebilehe Uuendamine",
        other: "Muud Teenused",
      },
      info: {
        title: "Kontaktandmed",
        description:
          "Mitmed viisid meiega ühenduse saamiseks. Vali endale sobiv.",
        responseTitle: "Kiire Vastus Garanteeritud",
        responseText:
          "Hindame su aega. Saate vastuse 24 tunni jooksul tööpäevadel. Kiired küsimused? Helista kohe.",
        email: "E-post",
        location: "Asukoht",
        locationText: "Asume Eestis, Teenindame Kogu Maailma",
        hours: "Lahtiolekuajad",
        hoursText: "Esmaspäev - Reede: 12:00 - 18:00 EET",
      },
      success: "Sõnum edukalt saadetud! Võtame sinuga peagi ühendust.",
      error: "Sõnumi saatmine ebaõnnestus. Palun proovi uuesti.",
    },
    about: {
      title: "Meist",
      subtitle:
        "Tere tulemast Erisu juurde - oleme alles alustamas ja tahaksime, et sina oleksid osa meie teekonnast.",
      paragraph1:
        "See on meie esimene veebisait ja oleme põnevil end tutvustada. Erisu on uus ettevõte, mis pakub konsultatsiooni- ja digiteenuseid, et aidata ettevõtetel edukaks saada.",
      paragraph2:
        "Kuigi me alles alustame ja meil pole veel pikka ajalugu, on meil kirg, pühendumus ja siiras soov pakkuda erakordselt erilist teenust. Mõistame, et uue ettevõtte valimine võib olla raske, kuid me oleme siin, et tõestada ennast kvaliteetse töö ja ausate suhete kaudu.",
      paragraph3:
        "Usume autentsete suhete loomisesse klientidega juba esimesest päevast. Olles ise uus firma, mõistame väljakutseid, millega ettevõtted silmitsi seisavad, ning oleme innukad kasutama oma oskusi ja värskeid lähenemisviise, et aidata teid.",
      paragraph4:
        "Iga suur ettevõte alustas kuskilt ja see on meie algus. Otsime kliente, kes on valmis koos meiega kasvama, ning vastutasuks lubame anda parima, konkurentsivõimelisi hindu ja personaalset tähelepanu, mida suuremad firmad sageli pakkuda ei suuda.",
      whyChooseTitle: "Miks Valida Meid?",
      value1Title: "Värske Perspektiiv",
      value1Desc:
        "Toome innovaatilisi ideid ja kaasaegseid lähenemisviise äriprobleemide lahendamiseks.",
      value2Title: "Pühendunud Tugi",
      value2Desc:
        "Väiksema ettevõttena saame pakkuda seda, mida suured agentuurid ei saa - personaalset tähelepanu igale kliendile.",
      value3Title: "Konkurentsivõimeline Hind",
      value3Desc: "Pakume kvaliteetseid veebilahendusi taskukohaste hindadega.",
      value4Title: "Kasvame Koos",
      value4Desc:
        "Sinu edu on meie edu - oleme pühendunud sinu projekti õnnestumisele.",
      ctaTitle: "Valmis Olema Meie Esimene Edukas Lugu?",
      ctaText:
        "Oleme innukad võtma vastu uusi projekte ja tõestama, mida suudame. Alustame vestlust selle üle, kuidas saame aidata sinu äril edukaks saada.",
    },
    portfolio: {
      title: "Meie Portfoolio",
      subtitle: "Näited veebilehtedest, mida loome",
      types: {
        ecommerce: {
          title: "E-poe Lehed",
          description: "Veebikauplused ja müügiplatvormid",
        },
        business: {
          title: "Äri Veebilehed",
          description: "Ettevõtte ja professionaalsed veebilehed",
        },
        portfolio: {
          title: "Portfoolio Lehed",
          description: "Isiklikud ja loomingulised portfooliod",
        },
        booking: {
          title: "Broneerimise Lehed",
          description: "Reserveerimise ja aja broneerimise platvormid",
        },
      },
      empty:
        "Portfoolio näited tulevad varsti! Siia lisame lõpetatud projektid.",
      examples: {
        erisu: {
          name: "Erisu",
          url: "erisu.eu",
          description:
            "Meie enda äriteenuste veebileht - kaasaegne, kahekeelne platvorm, mis tutvustab konsultatsiooni ja digiteenuseid.",
          features:
            "Kahekeelne (Eesti/Inglise), Kontaktvorm e-posti integratsiooniga, Kohanelik disain, Teenuste kataloog",
          tech: "React, TypeScript, Tailwind CSS, Express.js, PostgreSQL",
        },
        templatereuser: {
          name: "Teenuste Broneerimise Mall",
          url: "https://example-website-booking.replit.app",
          linkText: "Broneerimise veebilehe näidis",
          description:
            "Terviklik, tootmisvalmis broneerimismall, mis on loodud teenusettevõtetele. Sisaldab täielikke kliendi broneerimise voogusid, portfoolio esitlust, halduspaneele ja professionaalset disainisüsteemi.",
          features:
            "Mitme sammuga broneerimissüsteem, Teenuste portfoolio esitlus, Kliendi töölaud, Halduspaneel, Kalendri ja ajaslotide valik, Reaalajas saadavus, Reageeriv disainisüsteem, Täielik UI komponentide raamatukogu",
          tech: "React, TypeScript, Tailwind CSS, Poppins/Inter Fondid, Modulaarne Arhitektuur",
        },
      },
    },
    footer: {
      description:
        "Muudame ettevõtteid professionaalse nõustamise ja digilahenduste kaudu.",
      company: "Ettevõte",
      legal: "Juriidiline",
      links: {
        aboutUs: "Meist",
        services: "Meie Teenused",
        portfolio: "Portfoolio",
        catalog: "Kataloog",
        contact: "Kontakt",
        privacy: "Privaatsuspoliitika",
        terms: "Kasutustingimused",
      },
      copyright: "Erisu. Kõik õigused kaitstud.",
    },
  },
};
