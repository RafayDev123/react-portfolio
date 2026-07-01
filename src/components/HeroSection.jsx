function HeroSection() {
  return (
    <header id="top" className="grid min-h-[86vh] items-stretch border-b border-ink lg:grid-cols-[1.3fr_0.7fr]">
      <div className="flex flex-col justify-center px-8 py-14 md:px-8 lg:px-8 lg:py-14">
        <div className="mb-6 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-grey">
          <span className="h-2.5 w-2.5 rounded-full bg-ink" />Available for freelance & remote work
        </div>
        <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
          <span className="block">Web Developer</span>
          <span className="block"><em>&amp; AI Solutions</em></span>
          <span className="block">Builder</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-grey">
          I'm Rafay Siddiqui, a Frontend Developer based in Pakistan, creating high performance websites and AI-powered applications for businesses. With three successfully delivered client projects across two countries, I focus on building fast, scalable, and user-centered digital experiences all while pursuing my education.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#work" className="rounded-full border border-ink bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:opacity-90">View Work →</a>
          <a href="#contact" className="rounded-full border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-ink transition hover:bg-ink hover:text-white">Get in Touch</a>
        </div>
      </div>
      <div className="flex items-center justify-center border-t border-ink bg-warm p-8 lg:border-l lg:border-t-0">
        <img src="/img/avater.png" alt="Illustrated portrait of Aroosha Khalid" className="w-full max-w-[420px]" />
      </div>
    </header>
  );
}

export default HeroSection;
