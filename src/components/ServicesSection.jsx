function ServicesSection({ services }) {
  return (
    <section id="services" className="border-b border-ink">
      <div className="mx-auto max-w-[1180px] px-8 py-20">
        <h2 className="font-serif text-4xl sm:text-5xl">What I can build for you</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.num} className="border border-ink bg-warm p-8">
              <div className="text-sm font-medium uppercase tracking-[0.08em] text-grey">{service.num}</div>
              <h3 className="mt-4 font-serif text-2xl">{service.title}</h3>
              <p className="mt-4 text-lg leading-8 text-grey">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
