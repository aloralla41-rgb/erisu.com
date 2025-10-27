import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Catalog from "@/pages/Catalog";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import PortfolioPage from "@/pages/portfolio/PortfolioPage";
import EcommercePage from "@/pages/portfolio/EcommercePage";
import BusinessPage from "@/pages/portfolio/BusinessPage";
import PersonalPage from "@/pages/portfolio/PersonalPage";
import BookingPage from "@/pages/portfolio/BookingPage";
import NotFound from "@/pages/not-found";

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -20,
  },
};

const pageTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.3,
};

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

function Router() {
  const [location] = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/">
          <PageWrapper>
            <Home />
          </PageWrapper>
        </Route>
        <Route path="/about">
          <PageWrapper>
            <About />
          </PageWrapper>
        </Route>
        <Route path="/portfolio">
          <PageWrapper>
            <PortfolioPage />
          </PageWrapper>
        </Route>
        <Route path="/portfolio/ecommerce">
          <PageWrapper>
            <EcommercePage />
          </PageWrapper>
        </Route>
        <Route path="/portfolio/business">
          <PageWrapper>
            <BusinessPage />
          </PageWrapper>
        </Route>
        <Route path="/portfolio/personal">
          <PageWrapper>
            <PersonalPage />
          </PageWrapper>
        </Route>
        <Route path="/portfolio/booking">
          <PageWrapper>
            <BookingPage />
          </PageWrapper>
        </Route>
        <Route path="/catalog">
          <PageWrapper>
            <Catalog />
          </PageWrapper>
        </Route>
        <Route path="/contact">
          <PageWrapper>
            <Contact />
          </PageWrapper>
        </Route>
        <Route path="/privacy">
          <PageWrapper>
            <PrivacyPolicy />
          </PageWrapper>
        </Route>
        <Route path="/terms">
          <PageWrapper>
            <TermsOfService />
          </PageWrapper>
        </Route>
        <Route>
          <PageWrapper>
            <NotFound />
          </PageWrapper>
        </Route>
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
          <Toaster />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
