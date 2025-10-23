export default function AboutSection() {
  const values = [
    {
      title: "Fresh Perspective",
      description: "We bring innovative ideas and modern approaches to solving business challenges.",
    },
    {
      title: "Dedicated Support",
      description: "As a new company, every client matters to us and receives our full attention.",
    },
    {
      title: "Competitive Pricing",
      description: "We offer quality services at accessible prices as we build our portfolio.",
    },
    {
      title: "Growth Together",
      description: "We're building our business alongside yours, committed to mutual success.",
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight" data-testid="text-about-heading">
            About Erisu
          </h2>
          <p className="text-xl text-muted-foreground">
            Welcome to Erisu - we're just getting started, and we'd love for you to be part of our journey.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              This is our first website, and we're excited to introduce ourselves. Erisu is a new business
              dedicated to providing consulting, training, and digital services to help businesses succeed.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              While we're just starting out and don't have a long client list yet, what we do have is
              passion, dedication, and a genuine commitment to delivering exceptional service. We understand
              that choosing a new company can be uncertain, but we're here to prove ourselves through
              quality work and honest communication.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in building authentic relationships with our clients from day one. As a startup
              ourselves, we understand the challenges businesses face, and we're eager to apply our skills
              and fresh perspective to help you overcome them.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Every great company started somewhere, and this is our beginning. We're looking for clients
              who are willing to grow with us, and in return, we promise to give you our absolute best
              effort, competitive pricing, and personalized attention that larger, established firms often
              can't provide.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Why Choose Us?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow"
                data-testid={`value-${index}`}
              >
                <h4 className="text-xl font-semibold mb-3 text-primary">{value.title}</h4>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center p-8 rounded-lg bg-primary/5 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">Ready to Be Our First Success Story?</h3>
          <p className="text-lg text-muted-foreground mb-6">
            We're eager to take on new projects and prove what we can do. Let's start a conversation
            about how we can help your business succeed.
          </p>
        </div>
      </div>
    </section>
  );
}
