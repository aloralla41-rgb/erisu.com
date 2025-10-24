import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "et";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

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
      catalog: "Catalog",
      contact: "Get In Touch",
    },
    hero: {
      title1: "Transform your website with",
      title2: "Expert Solutions",
      subtitle: "Erisu is made especially for you whenever and wherever. We are here to help you to get the best solution for your business.",
      getStarted: "Get Started",
      learnMore: "Learn More",
    },
    services: {
      title: "Our Services",
      subtitle: "Comprehensive solutions tailored to your needs",
      consulting: {
        title: "Consulting",
        description: "Strategic guidance to optimize your business processes",
      },
      training: {
        title: "Training",
        description: "Expert-led programs to upskill your team",
      },
      digital: {
        title: "Digital Solutions",
        description: "Cutting-edge technology to drive your business forward",
      },
    },
    catalog: {
      title: "Our Catalog",
      comingSoon: "Coming Soon",
      subtitle: "We're preparing something special for you",
      description: "Our service catalog is currently being developed. Check back soon to discover all the amazing solutions we have in store for your business.",
    },
    about: {
      title: "About Erisu",
      subtitle: "Your Partner in Business Excellence",
      intro: "Erisu is a modern business services company dedicated to helping organizations achieve their full potential through expert consulting, comprehensive training, and innovative digital solutions.",
      mission: {
        title: "Our Mission",
        description: "We believe in empowering businesses with the tools, knowledge, and strategies they need to thrive in today's competitive landscape.",
      },
      approach: {
        title: "Our Approach",
        description: "We take a personalized approach to every client, understanding that each business has unique challenges and goals. Our team works closely with you to develop solutions that are both practical and transformative.",
      },
      values: {
        title: "Our Values",
        excellence: {
          title: "Excellence",
          description: "We strive for the highest quality in everything we do",
        },
        innovation: {
          title: "Innovation",
          description: "We embrace new ideas and cutting-edge solutions",
        },
        integrity: {
          title: "Integrity",
          description: "We build trust through transparency and honesty",
        },
        collaboration: {
          title: "Collaboration",
          description: "We work together with our clients to achieve success",
        },
      },
      location: "Based in Estonia, Available Globally",
      cta: "Ready to transform your business? Let's talk about how we can help.",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Ready to transform your business? Let's discuss how we can help.",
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
        budget: "Budget Range",
        budgetSelect: "Select budget range",
        submit: "Send Message",
        sending: "Sending...",
        successTitle: "Message Sent!",
        successMessage: "Thank you for reaching out. We'll get back to you soon.",
        privacyText: "I agree to the",
        privacyLink: "Privacy Policy",
        privacyConsent: "and consent to being contacted",
        securityNote: "All of your information is secured and not publicly available to anyone other than us.",
        validationError: "Validation Error",
        validationMessage: "Please check the form for errors.",
        failedTitle: "Failed to Send Message",
        failedMessage: "Please try again later or email us directly at info@erisu.eu",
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
        training: "Training Programs",
        digital: "Digital Solutions",
        other: "Other Services",
      },
      budgets: {
        small: "Less than €5,000",
        medium: "€5,000 - €20,000",
        large: "€20,000 - €50,000",
        enterprise: "€50,000+",
      },
      info: {
        title: "Contact Information",
        description: "Multiple ways to reach us. Choose what works best for you.",
        responseTitle: "Quick Response Guaranteed",
        responseText: "We value your time. Expect a response within 24 hours on business days. Urgent matters? Call us directly.",
        email: "Email",
        location: "Location",
        locationText: "Based in Estonia, Available Globally",
        hours: "Business Hours",
        hoursText: "Monday - Friday: 9:00 AM - 6:00 PM EET",
      },
      success: "Message sent successfully! We'll get back to you soon.",
      error: "Failed to send message. Please try again.",
    },
    footer: {
      description: "Transforming businesses through expert consulting, training, and digital solutions.",
      company: "Company",
      legal: "Legal",
      links: {
        aboutUs: "About Us",
        services: "Our Services",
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
      catalog: "Kataloog",
      contact: "Võta Ühendust",
    },
    hero: {
      title1: "Muuda oma veebileht",
      title2: "Professionaalseks",
      subtitle: "Erisu on loodud just sinu jaoks, kus iganes ja millal iganes. Aitame sul leida parima lahenduse oma äri jaoks.",
      getStarted: "Alusta Kohe",
      learnMore: "Loe Lähemalt",
    },
    services: {
      title: "Meie Teenused",
      subtitle: "Terviklikud lahendused sinu vajadustele",
      consulting: {
        title: "Konsultatsioon",
        description: "Strateegiline nõustamine äriprotsesside optimeerimiseks",
      },
      training: {
        title: "Koolitus",
        description: "Professionaalsed programmid meeskonna oskuste arendamiseks",
      },
      digital: {
        title: "Digiteenused",
        description: "Kaasaegsed tehnoloogiad ettevõtte arendamiseks",
      },
    },
    catalog: {
      title: "Meie Kataloog",
      comingSoon: "Tulekul Varsti",
      subtitle: "Valmistame ette midagi erilist",
      description: "Meie teenuste kataloog on hetkel väljatöötamisel. Külasta meid varsti, et avastada kõik suurepärased lahendused, mida pakume sinu äri jaoks.",
    },
    about: {
      title: "Meist",
      subtitle: "Sinu Partner Edukuses",
      intro: "Erisu on kaasaegne äriteenuste ettevõte, mis aitab organisatsioonidel saavutada oma täit potentsiaali professionaalse nõustamise, põhjaliku koolituse ja uuenduslike digilahenduste kaudu.",
      mission: {
        title: "Meie Missioon",
        description: "Usume ettevõtete võimestamisse vajalike tööriistade, teadmiste ja strateegiatega, et õnnestuda tänases konkurentsikeskkonnas.",
      },
      approach: {
        title: "Meie Lähenemine",
        description: "Kasutame igale kliendile isikupärastatud lähenemist, mõistes et igal ettevõttel on ainulaadsed väljakutsed ja eesmärgid. Meie meeskond teeb sinuga tihedat koostööd praktiliste ja muutvate lahenduste väljatöötamiseks.",
      },
      values: {
        title: "Meie Väärtused",
        excellence: {
          title: "Tipptase",
          description: "Püüdleme kõrgeima kvaliteedi poole kõiges, mida teeme",
        },
        innovation: {
          title: "Innovatsioon",
          description: "Omaksume uusi ideid ja kaasaegseid lahendusi",
        },
        integrity: {
          title: "Ausus",
          description: "Loome usaldust läbipaistvuse ja aususe kaudu",
        },
        collaboration: {
          title: "Koostöö",
          description: "Teeme koos klientidega tööd edu saavutamiseks",
        },
      },
      location: "Asume Eestis, Teenindame Kogu Maailma",
      cta: "Valmis muutma oma äri? Arutame, kuidas saame sind aidata.",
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
        budget: "Eelarve",
        budgetSelect: "Vali eelarve",
        submit: "Saada Sõnum",
        sending: "Saadan...",
        successTitle: "Sõnum Saadetud!",
        successMessage: "Täname pöördumise eest. Võtame sinuga peagi ühendust.",
        privacyText: "Nõustun",
        privacyLink: "privaatsuspoliitikaga",
        privacyConsent: "ja luban ühendust võtta",
        securityNote: "Kogu sinu informatsioon on turvatud ja pole avalikult kättesaadav kellelegi peale meie.",
        validationError: "Valideerimise Viga",
        validationMessage: "Palun kontrolli vormi vigu.",
        failedTitle: "Sõnumi Saatmine Ebaõnnestus",
        failedMessage: "Palun proovi hiljem uuesti või kirjuta meile otse aadressil info@erisu.eu",
        errors: {
          nameRequired: "Nimi on kohustuslik",
          emailRequired: "E-post on kohustuslik",
          emailInvalid: "Vigane e-posti formaat",
          messageRequired: "Sõnum on kohustuslik",
          privacyRequired: "Pead nõustuma privaatsuspoliitikaga",
        },
      },
      services: {
        consulting: "Ärikonsultatsioon",
        training: "Koolitusprogrammid",
        digital: "Digiteenused",
        other: "Muud Teenused",
      },
      budgets: {
        small: "Alla €5,000",
        medium: "€5,000 - €20,000",
        large: "€20,000 - €50,000",
        enterprise: "€50,000+",
      },
      info: {
        title: "Kontaktandmed",
        description: "Mitmed viisid meiega ühenduse saamiseks. Vali endale sobiv.",
        responseTitle: "Kiire Vastus Garanteeritud",
        responseText: "Hindame su aega. Ootame vastust 24 tunni jooksul tööpäevadel. Kiireloomulised küsimused? Helista otse.",
        email: "E-post",
        location: "Asukoht",
        locationText: "Asume Eestis, Teenindame Kogu Maailma",
        hours: "Lahtiolekuajad",
        hoursText: "Esmaspäev - Reede: 9:00 - 18:00 EET",
      },
      success: "Sõnum edukalt saadetud! Võtame sinuga peagi ühendust.",
      error: "Sõnumi saatmine ebaõnnestus. Palun proovi uuesti.",
    },
    footer: {
      description: "Muudame ettevõtteid professionaalse nõustamise, koolituse ja digilahenduste kaudu.",
      company: "Ettevõte",
      legal: "Juriidiline",
      links: {
        aboutUs: "Meist",
        services: "Meie Teenused",
        catalog: "Kataloog",
        contact: "Kontakt",
        privacy: "Privaatsuspoliitika",
        terms: "Kasutustingimused",
      },
      copyright: "Erisu. Kõik õigused kaitstud.",
    },
  },
};
