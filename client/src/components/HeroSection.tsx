import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Hero_collaboration_workspace_image_79cb7770.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Expert Solutions
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Erisu is made espesially for you whenever and wherever. We are here to help you to get the best solution for your business.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" asChild>
                <Button size="lg" className="gap-2 transition-transform hover:scale-105" data-testid="button-get-started">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about" asChild>
                <Button size="lg" variant="outline" className="transition-transform hover:scale-105" data-testid="button-learn-more">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Professional team collaboration"
                className="w-full h-auto"
                data-testid="img-hero"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-chart-2/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
