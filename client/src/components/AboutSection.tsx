import aboutImage from "@assets/generated_images/Team_meeting_about_image_a4a7c748.png";

export default function AboutSection() {
  const stats = [
    { value: "500+", label: "Happy Clients" },
    { value: "15+", label: "Years Experience" },
    { value: "50+", label: "Expert Team" },
    { value: "98%", label: "Success Rate" },
  ];

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src={aboutImage}
                alt="Our team at work"
                className="w-full h-auto"
                data-testid="img-about"
              />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight" data-testid="text-about-heading">
              About Erisu
            </h2>
            <p className="text-lg text-muted-foreground">
              Founded on the belief that every business deserves access to world-class
              expertise, Erisu has been at the forefront of business transformation for
              over 15 years.
            </p>
            <p className="text-muted-foreground">
              Our team of seasoned professionals brings together diverse industry
              experience, cutting-edge methodologies, and a genuine commitment to your
              success. We don't just provide services—we build lasting partnerships that
              drive measurable results.
            </p>
            <p className="text-muted-foreground">
              From startups to enterprise organizations, we tailor our approach to meet
              your unique challenges and opportunities, ensuring that every engagement
              delivers exceptional value.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center space-y-2"
              data-testid={`stat-${index}`}
            >
              <div className="text-4xl lg:text-5xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
