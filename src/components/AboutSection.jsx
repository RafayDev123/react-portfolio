function AboutSection() {
  return (
    <section id="about" className="border-b border-ink">
      <div className="mx-auto max-w-[1180px] px-8 py-20">
        <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Built through real work,<br /> not just coursework.</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-lg leading-8 text-grey">
            <p>I'm a <b className="font-semibold text-ink">Software Engineering</b> student with 3+ years of experience, I work as a <b className="font-semibold text-ink">Frontend Developer</b> at <b className="font-semibold text-ink">Sidz Solution,</b> building high performance websites and AI powered applications that help businesses achieve their digital goals.</p>
            <p>I believe great software is more than clean code it's about solving real business problems, creating seamless user experiences, and building products that deliver lasting value.</p>
            <p>Beyond development, I use modern <b className="font-semibold text-ink">AI assisted</b> workflows to accelerate the development process without compromising code quality. This allows me to deliver reliable solutions efficiently while maintaining high engineering standards.</p>
          </div>
          <div className="grid gap-4">
            <div className="border border-ink bg-warm p-6">
              <div className="font-serif text-4xl font-semibold">50+</div>
              <div className="mt-2 text-sm uppercase tracking-[0.08em] text-grey">Client sites delivered</div>
            </div>
            <div className="border border-ink bg-warm p-6">
              <div className="font-serif text-4xl font-semibold">8+</div>
              <div className="mt-2 text-sm uppercase tracking-[0.08em] text-grey">Countries served Pakistan &amp; others</div>
            </div>
            <div className="border border-ink bg-warm p-6">
              <div className="font-serif text-4xl font-semibold">2023</div>
              <div className="mt-2 text-sm uppercase tracking-[0.08em] text-grey">Freelancing since</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
