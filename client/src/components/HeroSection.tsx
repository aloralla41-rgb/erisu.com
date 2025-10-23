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
              Erisu delivers world-class consulting, training, and digital services
              to help your organization achieve excellence and sustainable growth.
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
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs font-medium"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>Trusted by 500+ businesses worldwide</span>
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
