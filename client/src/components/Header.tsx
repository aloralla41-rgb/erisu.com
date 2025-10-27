import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Languages } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { label: t("nav.service"), path: "/" },
    { label: t("nav.about"), path: "/about" },
    { label: t("nav.portfolio"), path: "/portfolio" },
    { label: t("nav.catalog"), path: "/catalog" },
    { label: t("nav.contact"), path: "/contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2" data-testid="link-home">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Erisu
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} asChild>
                <Button
                  variant="ghost"
                  className="font-medium hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105"
                  data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="hidden md:flex items-center gap-2 font-medium hover:bg-primary hover:text-primary-foreground transition-all"
              data-testid="button-language-toggle"
            >
              <Languages className="h-4 w-4" />
              {language === "en" ? "EST" : "ENG"}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path} asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-start font-medium hover:bg-primary hover:text-primary-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <Button
                variant="outline"
                className="w-full justify-start font-medium mt-2"
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                data-testid="button-mobile-language-toggle"
              >
                <Languages className="h-4 w-4 mr-2" />
                {language === "en" ? "Eesti keel" : "English"}
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
