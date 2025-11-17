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
      service: "Services",
      about: "About",
      portfolio: "Portfolio",
      catalog: "Catalog",
      contact: "Get Started",
    },
    hero: {
      title1: "Your Website Should",
      title2: "Make You Money",
      subtitle:
        "Most websites just sit there. Yours will convert visitors into paying customers. Affordable, fast, and built to grow your business.",
      getStarted: "Get Your Website",
      learnMore: "See How It Works",
    },
    services: {
      title: "What We Do",
      subtitle: "Simple solutions that actually work",
      consulting: {
        title: "We'll Teach You",
        description:
          "Don't want to pay monthly fees? We'll show you how to manage everything yourself. One-time payment, lifetime skills.",
      },
      digital: {
        title: "Beautiful Websites",
        description:
          "Your customers will remember your site. Clean, fast, and designed to make them click 'Buy Now'.",
      },
      website: {
        title: "New Website - €400-800",
        description:
          "Professional website built in 7 days. No hidden costs. You keep full ownership.",
      },
      modernization: {
        title: "Fix Your Old Site",
        description:
          "Is your website from 2010? We'll make it modern, fast, and mobile-friendly for €300-600.",
      },
    },
    catalog: {
      title: "Our Packages",
      comingSoon: "Coming This Week",
      subtitle: "Simple pricing. No surprises.",
      description:
        "We're launching ready-to-go website packages. Pick your style, add your content, launch in days.",
    },
    contact: {
      title: "Let's Talk",
      subtitle:
        "Free consultation. No pressure. Just honest advice about what your business needs.",
      form: {
        name: "Your Name",
        namePlaceholder: "John Doe",
        email: "Email",
        emailPlaceholder: "john@example.com",
        service: "What do you need?",
        serviceSelect: "Choose one",
        message: "Tell us about your business",
        messagePlaceholder: "I need a website for my cafe in Pärnu...",
        optionalInfo: "Optional",
        hide: "Hide",
        company: "Business Name",
        companyLabel: "Your Business",
        companyPlaceholder: "e.g. M",
        phone: "Phone",
        phoneLabel: "Phone Number",
        phonePlaceholder: "+372 5xxx xxxx",
        serviceLabel: "I'm interested in",
        submit: "Send Message (We Reply Fast)",
        sending: "Sending...",
        successTitle: "Got It!",
        successMessage: "We'll email you within 24 hours. Usually much faster.",
        privacyText: "I agree to the",
        privacyLink: "Privacy Policy",
        privacyConsent: "and consent to being contacted",
        securityNote:
          "Your info is private. We never share or sell your details.",
        validationError: "Oops",
        validationMessage: "Please fill in all required fields.",
        failedTitle: "Something Went Wrong",
        failedMessage: "Try again or email us: info@erisu.eu",
        errors: {
          nameRequired: "We need your name",
          emailRequired: "We need your email",
          emailInvalid: "That email doesn't look right",
          messageRequired: "Tell us what you need",
          privacyRequired: "Please accept the privacy policy",
        },
      },
      services: {
        consulting: "Learn to Manage It Myself",
        digital: "Beautiful Website",
        website: "New Website (€400-800)",
        modernization: "Fix My Old Website (€300-600)",
        other: "Not Sure / Just Asking",
      },
      info: {
        title: "Contact Info",
        description: "Email or call. Whatever works for you.",
        responseTitle: "We Reply Fast",
        responseText:
          "Usually within a few hours. Always within 24 hours on weekdays.",
        email: "Email",
        location: "Location",
        locationText: "Based in Pärnu, Estonia",
        hours: "When We're Available",
        hoursText: "Monday - Friday: 4:00 PM - 11:30 PM",
      },
      success: "Message sent! Expect our reply soon.",
      error: "Failed to send. Try again or email us directly.",
    },
    about: {
      title: "Who We Are",
      subtitle: "We're new, we're hungry, and we charge fair prices.",
      paragraph1:
        "Erisu started because we saw too many Estonian small businesses paying €2,000+ for basic websites. That's crazy.",
      paragraph2:
        "We're a 16-year-old entrepreneur from Pärnu who learned to build professional websites. No fancy office. No expensive overhead. Just good work at honest prices.",
      paragraph3:
        "Our first client paid €800 for a complete cafe website with online ordering. She's happy. We're happy. That's how business should work.",
      paragraph4:
        "Yes, we're new. But that means we work harder, respond faster, and charge less. We're building our reputation one happy client at a time.",
      whyChooseTitle: "Why Choose Erisu?",
      value1Title: "Honest Pricing",
      value1Desc:
        "€400-800 for a complete website. No hidden fees. No monthly subscriptions unless you want them.",
      value2Title: "Fast Delivery",
      value2Desc:
        "Your website is ready in 7-10 days. Not 3 months like big agencies.",
      value3Title: "You Own Everything",
      value3Desc:
        "Full ownership. Full control. We'll even teach you how to update it yourself.",
      value4Title: "Real Support",
      value4Desc:
        "Direct contact with the person building your site. No middlemen. No waiting.",
      ctaTitle: "Ready to Get Started?",
      ctaText:
        "Let's build something great for your business. Send us a message and we'll reply within 24 hours.",
    },
    portfolio: {
      title: "Our Work",
      subtitle: "Real websites we've built",
      types: {
        ecommerce: {
          title: "Online Stores",
          description: "Sell products online",
        },
        business: {
          title: "Business Websites",
          description: "Professional company sites",
        },
        portfolio: {
          title: "Portfolio Sites",
          description: "Showcase your work",
        },
        booking: {
          title: "Booking Systems",
          description: "Take appointments online",
        },
      },
      empty:
        "Building our portfolio now! Check back soon to see completed projects.",
      examples: {
        erisu: {
          name: "Erisu (This Site)",
          url: "erisu.eu",
          description:
            "Our own business website. Bilingual, fast, mobile-friendly. Built in 3 days.",
          features:
            "Estonian & English, Contact form, Mobile responsive, Service pages",
          tech: "React, TypeScript, Tailwind CSS",
        },
        templatereuser: {
          name: "Männi Kohvik",
          url: "Coming Soon",
          linkText: "Launching this week",
          description:
            "Complete cafe website with menu, online ordering, and table QR codes. €800 project.",
          features:
            "Online ordering, Payment processing, SMS notifications, Menu management, Table QR codes, Mobile-friendly",
          tech: "React, GloriaFood Integration, Google Sheets",
        },
      },
    },
    footer: {
      description: "Affordable websites for Estonian small businesses.",
      company: "Company",
      legal: "Legal",
      links: {
        aboutUs: "About",
        services: "Services",
        portfolio: "Portfolio",
        catalog: "Packages",
        contact: "Contact",
        privacy: "Privacy",
        terms: "Terms",
      },
      copyright: "Erisu. All rights reserved.",
    },
  },
  et: {
    nav: {
      service: "Teenused",
      about: "Meist",
      portfolio: "Tööd",
      catalog: "Paketid",
      contact: "Alusta",
    },
    hero: {
      title1: "Sinu veebileht peaks",
      title2: "Tooma sulle raha",
      subtitle:
        "Enamik veebilehti lihtsalt eksisteerivad. Sinu oma muudab külastajad klientideks. Taskukohane, kiire ja tehtud äri kasvatamiseks.",
      getStarted: "Telli Veebileht",
      learnMore: "Vaata Kuidas",
    },
    services: {
      title: "Mida Me Teeme",
      subtitle: "Lihtsad lahendused mis töötavad",
      consulting: {
        title: "Õpetame Sind",
        description:
          "Ei taha igakuiseid kulusid? Näitame kuidas kõike ise hallata. Üks makse, oskused eluks ajaks.",
      },
      digital: {
        title: "Ilusad Veebilehed",
        description:
          "Sinu kliendid mäletavad sinu lehte. Puhas, kiire ja tehtud nii, et nad klikivad 'Osta Kohe'.",
      },
      website: {
        title: "Uus Veebileht - €400-800",
        description:
          "Professionaalne veebileht valmis 7 päevaga. Ei mingeid peidetud kulusid.",
      },
      modernization: {
        title: "Uuenda Vana Lehte",
        description:
          "On su veebileht aastast 2010? Teeme selle kaasaegseks, kiireks ja mobiilsõbralikuks €300-600 eest.",
      },
    },
    catalog: {
      title: "Meie Paketid",
      comingSoon: "Tulemas Sel Nädalal",
      subtitle: "Lihtne hinnakiri. Ei mingeid üllatusi.",
      description:
        "Käivitame valmis veebilehtede pakette. Vali stiil, lisa oma sisu, käivita päevade jooksul.",
    },
    contact: {
      title: "Räägime",
      subtitle:
        "Tasuta konsultatsioon. Ei survet. Lihtsalt ausad nõuanded, mida su äri vajab.",
      form: {
        name: "Sinu Nimi",
        namePlaceholder: "Jaan Tamm",
        email: "E-post",
        emailPlaceholder: "jaan@naide.ee",
        service: "Mida vajad?",
        serviceSelect: "Vali üks",
        message: "Räägi oma ärist",
        messagePlaceholder: "Vajan veebilehte oma kohvikule Pärnus...",
        optionalInfo: "Valikuline",
        hide: "Peida",
        company: "Ettevõtte Nimi",
        companyLabel: "Sinu Äri",
        companyPlaceholder: "nt. Männi Kohvik",
        phone: "Telefon",
        phoneLabel: "Telefoninumber",
        phonePlaceholder: "+372 5xxx xxxx",
        serviceLabel: "Huvitab",
        submit: "Saada (Vastame Kiiresti)",
        sending: "Saadan...",
        successTitle: "Sain Kätte!",
        successMessage:
          "Kirjutame sulle 24 tunni jooksul. Tavaliselt palju kiiremini.",
        privacyText: "Nõustun",
        privacyLink: "privaatsuspoliitikaga",
        privacyConsent: "ja luban ühendust võtta",
        securityNote:
          "Sinu info on privaatne. Me kunagi ei jaga ega müü su andmeid.",
        validationError: "Oih",
        validationMessage: "Palun täida kõik kohustuslikud väljad.",
        failedTitle: "Midagi läks valesti",
        failedMessage: "Proovi uuesti või kirjuta: info@erisu.eu",
        errors: {
          nameRequired: "Vajame su nime",
          emailRequired: "Vajame su emaili",
          emailInvalid: "See email ei näe õige välja",
          messageRequired: "Ütle mida vajad",
          privacyRequired: "Palun nõustu privaatsuspoliitikaga",
        },
      },
      services: {
        consulting: "Tahan Ise Õppida",
        digital: "Ilus Veebileht",
        website: "Uus Veebileht (€400-800)",
        modernization: "Uuenda Vana Lehte (€300-600)",
        other: "Pole Kindel / Lihtsalt Küsin",
      },
      info: {
        title: "Kontakt",
        description: "Email või helista. Mis sulle sobib.",
        responseTitle: "Vastame Kiiresti",
        responseText:
          "Tavaliselt paar tundi. Alati 24 tunni jooksul tööpäevadel.",
        email: "E-post",
        location: "Asukoht",
        locationText: "Asume Pärnus, Eestis",
        hours: "Millal Oleme Saadaval",
        hoursText: "Esmaspäev - Reede: 16:00 - 23:30",
      },
      success: "Sõnum saadetud! Ootame meie vastust peagi.",
      error: "Saatmine ebaõnnestus. Proovi uuesti või kirjuta otse.",
    },
    about: {
      title: "Kes Me Oleme",
      subtitle: "Oleme uued, oleme näljased ja küsime ausaid hindu.",
      paragraph1:
        "Erisu algas sest nägime liiga palju Eesti väikeettevõtteid maksmas €2,000+ lihtsate veebilehtede eest. See on hull.",
      paragraph2:
        "Oleme 16-aastane ettevõtja Pärnust kes õppis professionaalseid veebilehti tegema. Ei fancy kontoreid. Ei kalleid kulusid. Lihtsalt hea töö ausate hindadega.",
      paragraph3:
        "Meie esimene klient maksis €800 täieliku kohviku veebilehe eest koos online tellimusega. Ta on õnnelik. Meie oleme õnnelikud. Nii peakski äri käima.",
      paragraph4:
        "Jah, oleme uued. Aga see tähendab, et töötame rohkem, vastame kiiremini ja küsime vähem. Ehitame oma mainet üks õnnelik klient korraga.",
      whyChooseTitle: "Miks Valida Erisu?",
      value1Title: "Ausad Hinnad",
      value1Desc:
        "€400-800 täieliku veebilehe eest. Ei peidetud kulusid. Ei igakuiseid tellimusi kui sa ei taha.",
      value2Title: "Kiire Teostus",
      value2Desc:
        "Su veebileht on valmis 7-10 päevaga. Mitte 3 kuud nagu suurtes agentuurides.",
      value3Title: "Kõik On Sinu Oma",
      value3Desc:
        "Täielik omand. Täielik kontroll. Õpetame isegi kuidas ise uuendada.",
      value4Title: "Päris Tugi",
      value4Desc:
        "Otsene kontakt inimesega kes su lehte teeb. Ei vahendajaid. Ei ootamist.",
      ctaTitle: "Valmis Alustama?",
      ctaText:
        "Ehitame midagi ägedat su äri jaoks. Saada sõnum ja vastame 24 tunni jooksul.",
    },
    portfolio: {
      title: "Meie Tööd",
      subtitle: "Päris veebilehed mida oleme teinud",
      types: {
        ecommerce: {
          title: "E-poed",
          description: "Müü tooteid internetis",
        },
        business: {
          title: "Äri Lehed",
          description: "Professionaalsed firmalehed",
        },
        portfolio: {
          title: "Portfooliod",
          description: "Näita oma tööd",
        },
        booking: {
          title: "Broneerimised",
          description: "Võta vastu broneering internetis",
        },
      },
      empty: "Ehitame oma portfooliot praegu! Tule varsti tagasi.",
      examples: {
        erisu: {
          name: "Erisu (See Leht)",
          url: "erisu.eu",
          description:
            "Meie enda äri veebileht. Kahekeelne, kiire, mobiilisõbralik. Tehtud 3 päevaga.",
          features: "Eesti & Inglise, Kontaktvorm, Mobiilne, Teenuste lehed",
          tech: "React, TypeScript, Tailwind CSS",
        },
        templatereuser: {
          name: "Männi Kohvik",
          url: "Tulemas Varsti",
          linkText: "Käivitub sel nädalal",
          description:
            "Täielik kohviku veebileht menüü, online tellimuse ja laua QR koodidega. €800 projekt.",
          features:
            "Online tellimus, Maksed, SMS teavitused, Menüü haldus, Laua QR koodid, Mobiilisõbralik",
          tech: "React, GloriaFood Integratsioon, Google Sheets",
        },
      },
    },
    footer: {
      description: "Taskukohased veebilehed Eesti väikeettevõtetele.",
      company: "Ettevõte",
      legal: "Juriidiline",
      links: {
        aboutUs: "Meist",
        services: "Teenused",
        portfolio: "Tööd",
        catalog: "Paketid",
        contact: "Kontakt",
        privacy: "Privaatsus",
        terms: "Tingimused",
      },
      copyright: "Erisu. Kõik õigused kaitstud.",
    },
  },
};
