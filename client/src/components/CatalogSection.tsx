export default function CatalogSection() {
  return (
    <section className="py-20 px-6 lg:px-8 min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h2 className="text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
          Coming Soon
        </h2>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          We're working on something exciting. Stay tuned!
        </p>
      </div>
    </section>
  );
}
